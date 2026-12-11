# Natural light shadow along the whole lower contour (one rule for all cut photos).
# For each column the lowest point of the item is found; the shadow lies on the floor right under it:
# densest at the contact line, softly dissolving downward. The item itself is never darkened.
import sys,os,numpy as np
from PIL import Image,ImageFilter
src,dst,ids=sys.argv[1],sys.argv[2],sys.argv[3].split(','); os.makedirs(dst,exist_ok=True)
S=600; NONWHITE=238
CONTACT=(0.34,3.5)   # strength, fade length px
SOFT=(0.12,16)
for x in ids:
    im=Image.open(f'{src}/{x}.jpg').convert('RGB'); a=np.asarray(im).astype(float)
    m=Image.fromarray(((a.min(2)<NONWHITE)*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
    M=np.asarray(m)>0
    mp=f'{src}-mask/{x}.png'
    if os.path.exists(mp): M|=np.asarray(Image.open(mp).convert('L'))>128   # item mask from the background cut (white items)
    has=M.any(0); yb=np.where(has,S-1-np.argmax(M[::-1],0),-1)   # lowest item pixel per column
    # a rectangular picture (scene, tiles, framed photo) is not an object standing on the floor: no shadow
    ys,xs=np.where(M)
    if len(xs):
        bx=M[ys.min():ys.max()+1,xs.min():xs.max()+1]; yv=yb[has]
        if bx.mean()>0.85 and np.percentile(yv,90)-np.percentile(yv,10)<=3:
            im.save(f'{dst}/{x}.jpg',quality=86,optimize=True); continue
    # smooth the contact line: lowest point within +-7 columns, so ragged edges give no torn shadow
    yp=np.pad(yb,7,constant_values=-1); yb=np.max(np.lib.stride_tricks.sliding_window_view(yp,15),1)
    has=yb>=0
    # a column whose floor right under the contact is already shaded in the photo keeps its own shadow
    mn=a.min(2); clean=np.zeros(S)
    for c in np.where(has)[0]:
        seg=mn[min(S-1,yb[c]+2):min(S,yb[c]+8),c]
        clean[c]=1.0 if (len(seg) and seg.mean()>=248) else 0.0
    clean=np.convolve(clean,np.ones(9)/9,'same')
    yy=np.arange(S)[:,None]; d=(yy-yb[None,:]).astype(float)
    below=(d>0)&has[None,:]
    sh=np.where(below,CONTACT[0]*np.exp(-d/CONTACT[1])+SOFT[0]*np.exp(-d/SOFT[1]),0)
    sh=sh*clean[None,:]
    sh=np.asarray(Image.fromarray((np.clip(sh,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))).astype(float)/255
    sh*=below|(~M)                                   # only on the floor, never on the item
    sh*=(a.min(2)>=NONWHITE-10)
    out=(a*(1-sh[...,None])).clip(0,255).astype(np.uint8)
    Image.fromarray(out).save(f'{dst}/{x}.jpg',quality=86,optimize=True)
