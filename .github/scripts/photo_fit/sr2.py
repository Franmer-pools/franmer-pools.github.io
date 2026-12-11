# Real-ESRGAN x4 (photo model) for low-resolution product photos; CPU.
import os
import torch,numpy as np
from PIL import Image
from spandrel import ModelLoader
_m=None
def upscale(im,need=4):
    global _m
    if _m is None:
        _m=ModelLoader().load_from_file(os.path.join(os.environ.get('SRMODELS','/root/srmodels'),'RealESRGAN_x4plus.pth')).model.eval(); torch.set_num_threads(max(1,torch.get_num_threads()))
    a=torch.from_numpy(np.asarray(im.convert('RGB')).astype(np.float32)/255).permute(2,0,1)[None]
    with torch.no_grad(): o=_m(a)
    return Image.fromarray((o[0].permute(1,2,0).clamp(0,1).numpy()*255+0.5).astype(np.uint8))
