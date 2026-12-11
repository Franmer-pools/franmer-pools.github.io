# One rule for every product photo (Artem Dec 11): cut plain/odd grey backgrounds to white, then fit equal area.
import sys,os,glob
import numpy as np
from PIL import Image,ImageChops,ImageFilter
src,dst=sys.argv[1],sys.argv[2]; os.makedirs(dst,exist_ok=True)
mdst=dst.rstrip('/')+'-mask'; os.makedirs(mdst,exist_ok=True)   # item masks of cut photos (for the shadow)
only=set(sys.argv[3].split(',')) if len(sys.argv)>3 else None
S=600
ENHANCE=os.environ.get('ENHANCE','1')=='1'; enhanced=[]
def enhance(im):
    # Real-ESRGAN x4 (crisp) mixed with EDSR x4 (faithful), so the item gains detail without invented marks
    sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
    import sr,sr2
    a=sr2.upscale(im); b=sr.upscale(im,4).resize(a.size,Image.LANCZOS)
    # where the two disagree strongly (lettering, logos) keep the faithful EDSR version, so no marks are invented
    A=np.asarray(a).astype(np.float32); B=np.asarray(b).astype(np.float32)
    diff=np.asarray(Image.fromarray(np.abs(A-B).mean(2).clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6))).astype(np.float32)
    w=MIX*np.clip(1-(diff-5)/10,0,1)[...,None]
    E=(B*(1-w)+A*w)
    # faithfulness guard: shrink the result back to the original size; where it no longer matches the original
    # (lettering, small marks) use the plain enlargement, so nothing on the item changes
    O=np.asarray(im).astype(np.float32); L=np.asarray(im.resize(a.size,Image.LANCZOS)).astype(np.float32)
    def back(X): return np.abs(np.asarray(Image.fromarray(X.clip(0,255).astype(np.uint8)).resize(im.size,Image.LANCZOS)).astype(np.float32)-O).mean(2)
    ed=back(E)-back(L)
    ed=np.asarray(Image.fromarray(ed.clip(0,255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(2)).resize(a.size,Image.BILINEAR)).astype(np.float32)
    g=np.clip(1-(ed-3)/6,0,1)[...,None]
    return Image.fromarray((L*(1-g)+E*g).clip(0,255).astype(np.uint8))
MIX=float(os.environ.get('MIX','0.6'))
def border(a):
    return np.concatenate([a[0],a[-1],a[:,0],a[:,-1]])
def bg_model(a):
    f=a.astype(np.float32); h,w,_=f.shape
    yy,xx=np.mgrid[0:h,0:w]; yy=yy/h; xx=xx/w
    B=lambda y,x: np.stack([np.ones_like(y),x,y,x*x,y*y,x*y],-1)
    bm=np.zeros((h,w),bool); bm[:3]=bm[-3:]=True; bm[:,:3]=bm[:,-3:]=True
    Y,X=yy[bm],xx[bm]; V=f[bm]; keep=np.ones(len(V),bool)
    for it in range(4):   # robust: drop frame pixels that belong to the object, refit
        cos=[np.linalg.lstsq(B(Y[keep],X[keep]),V[keep][:,c],rcond=None)[0] for c in range(3)]
        pred=np.stack([B(Y,X)@co for co in cos],-1)
        r=np.abs(V-pred).max(1); keep=r<=10
        if keep.sum()<20: break
    model=np.stack([B(yy,xx)@co for co in cos],-1)
    return model,float(np.median(r[keep])) if keep.any() else 99.,float(keep.mean())
def grow_bg(a, tol=16):
    model,_,_=bg_model(a)
    tol=float(np.clip(0.45*(255-np.median(model)),6,16))
    f=a.astype(np.float32); sat=f.max(2)-f.min(2)
    cand=(np.abs(f-model).max(2)<=tol)&(sat<=30)
    mk=Image.fromarray((cand*255).astype(np.uint8)).copy(); px=mk.load(); w,h=mk.size
    from PIL import ImageDraw
    for x in range(w):
        for y in (0,h-1):
            if px[x,y]==255: ImageDraw.floodfill(mk,(x,y),128)
    for y in range(h):
        for x in (0,w-1):
            if px[x,y]==255: ImageDraw.floodfill(mk,(x,y),128)
    outside=np.asarray(mk)==128
    # enclosed patches of the same background colour (inside a ring, between ladder steps)
    rest=mk.copy(); rp=rest.load(); H=h*w; holes=np.zeros_like(outside)
    arr=np.asarray(rest).copy()
    ys,xs=np.where(arr==255)
    seen=np.zeros_like(outside)
    for y,x in zip(ys[::7],xs[::7]):
        if seen[y,x] or rp[int(x),int(y)]!=255: continue
        ImageDraw.floodfill(rest,(int(x),int(y)),64)
        comp=np.asarray(rest)==64
        seen|=comp
        if comp.sum()>0.004*H: holes|=comp
        ImageDraw.floodfill(rest,(int(x),int(y)),32)
    return outside|holes
def white_trim(im):
    w,h=im.size
    px=[im.getpixel(p) for p in [(1,1),(w-2,1),(1,h-2),(w-2,h-2)]]
    spread=max(max(c[i] for c in px)-min(c[i] for c in px) for i in range(3))
    bright=min(sum(c)/3 for c in px)
    if spread<=24 and bright>=200:
        bg=Image.new('RGB',im.size,tuple(sorted(c[i] for c in px)[2] for i in range(3)))
        diff=ImageChops.difference(im,bg).convert('L').filter(ImageFilter.MaxFilter(3)).point(lambda v:255 if v>22 else 0)
        bb=diff.getbbox()
        if bb and (bb[2]-bb[0])>w*0.15 and (bb[3]-bb[1])>h*0.15:
            return im.crop(bb),True
    return im,False
stats={'trim':0,'cut':0}; cutlist=[]
for f in sorted(glob.glob(src+'/*.jpg')):
    key=os.path.basename(f)[:-4]
    if only and key not in only: continue
    im=Image.open(f).convert('RGB')
    im,trimmed=white_trim(im)
    a=np.asarray(im); b=border(a).astype(int)
    bmed=np.median(b.mean(1)); bsat=np.median(b.max(1)-b.min(1))
    cut=False; mk=None
    if 195<=bmed<246 and bsat<=28:   # light grey frame: lift it to white (flat-field by the smooth background)
        model,resid,fitfrac=bg_model(a)
        if resid<=5 and fitfrac>=0.78:
            g=np.clip(a.astype(np.float32)/np.maximum(model,1)*255,0,255).astype(np.uint8)
            dm=Image.fromarray(((np.abs(a.astype(np.float32)-model).max(2)>7)*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(7))
            bb=dm.getbbox(); im=Image.fromarray(g)
            if bb: im=im.crop(bb)
            trimmed=True; cut=True; cutlist.append(key); a=np.asarray(im); b=border(a).astype(int)
            bmed=255
    if bmed<195 and bsat<=28:   # darker grey/black frame: cut the background out
        _,resid,fitfrac=bg_model(a)
        m=grow_bg(a) if (resid<=5 and fitfrac>=0.5) else np.zeros(a.shape[:2],bool)
        frac=m.mean(); bord=border(m).mean()
        if frac>0.12 and bord>0.80:   # most of the frame is smooth grey -> studio background, not a scene
            mask=Image.fromarray((~m*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1))
            white=Image.new('RGB',im.size,(255,255,255))
            im=Image.composite(im,white,mask)
            bb=Image.fromarray((~m*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).getbbox()
            mk=Image.fromarray((~m*255).astype(np.uint8))
            if bb: im=im.crop(bb); mk=mk.crop(bb)
            cut=trimmed=True; cutlist.append(key)
    ow,oh=im.size
    k=min(S*0.64/(ow*oh)**0.5, S*0.86/max(ow,oh)) if trimmed else S*0.92/max(ow,oh)
    if ENHANCE and k>1.3:   # low-resolution photo: restore detail before enlarging
        im=enhance(im); ow,oh=im.size; enhanced.append(key)
    k=min(S*0.64/(ow*oh)**0.5, S*0.86/max(ow,oh)) if trimmed else S*0.92/max(ow,oh)
    im=im.resize((max(1,round(ow*k)),max(1,round(oh*k))),Image.LANCZOS)
    out=Image.new('RGB',(S,S),(255,255,255)); out.paste(im,((S-im.size[0])//2,(S-im.size[1])//2))
    out.save(os.path.join(dst,key+'.jpg'),quality=86,optimize=True)
    if mk is not None:
        mo=Image.new('L',(S,S),0); mo.paste(mk.resize(im.size,Image.LANCZOS),((S-im.size[0])//2,(S-im.size[1])//2))
        mo.save(os.path.join(mdst,key+'.png'))
    stats['trim']+=trimmed; stats['cut']+=cut
print(stats); print(','.join(cutlist)); print('enhanced',len(enhanced))
