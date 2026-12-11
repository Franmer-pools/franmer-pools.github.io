# Sharpen low-resolution product photos: neural super-resolution (EDSR, OpenCV), never repainting the item.
import os
import cv2,numpy as np
from PIL import Image
_m={}
def _net(scale):
    if scale not in _m:
        n=cv2.dnn_superres.DnnSuperResImpl_create(); n.readModel(os.path.join(os.environ.get('SRMODELS','/root/srmodels'),f'EDSR_x{scale}.pb')); n.setModel('edsr',scale); _m[scale]=n
    return _m[scale]
def upscale(im,need):
    """im: PIL RGB; need: how many times the photo is enlarged on the site. Returns sharper image ~need x bigger."""
    scale=2 if need<=2.4 else 4
    a=cv2.cvtColor(np.asarray(im.convert('RGB')),cv2.COLOR_RGB2BGR)
    out=_net(scale).upsample(a)
    return Image.fromarray(cv2.cvtColor(out,cv2.COLOR_BGR2RGB))
