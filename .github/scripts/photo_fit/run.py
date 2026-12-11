# Nightly photo rule for franmer-shop.ru (Artem, Dec 11): every product photo in img/ gets a copy in img-fit/
# with one rule: grey background cut to white, equal share of the cell, low-quality photos sharpened
# (lettering kept as in the original), soft natural shadow along the lower contour.
# Only photos that have no img-fit copy yet (or are named in argv) are processed.
import os,sys,glob,subprocess,tempfile,shutil
here=os.path.dirname(os.path.abspath(__file__)); root=sys.argv[1]
redo=[x.strip() for x in os.environ.get('REDO','').split(',') if x.strip()]   # ids to redo by hand
src=os.path.join(root,'img'); out=os.path.join(root,'img-fit'); os.makedirs(out,exist_ok=True)
ids=sorted(os.path.basename(p)[:-4] for p in glob.glob(src+'/*.jpg'))
todo=[i for i in ids if i in redo or not os.path.exists(f'{out}/{i}.jpg')]
if '--list' in sys.argv: print(','.join(todo)); sys.exit(0)
if not todo: print('новых фото нет'); sys.exit(0)
t=tempfile.mkdtemp(); fit=os.path.join(t,'fit')
subprocess.run([sys.executable,os.path.join(here,'fit.py'),src,fit,','.join(todo)],check=True)
subprocess.run([sys.executable,os.path.join(here,'shadow.py'),fit,out,','.join(todo)],check=True)
print('обработано фото:',len(todo)); shutil.rmtree(t)
