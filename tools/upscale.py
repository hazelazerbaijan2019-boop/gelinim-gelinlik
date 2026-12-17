# Real-ESRGAN realesr-general-x4v3 ilə CPU-da 4x böyütmə (media.py çağırır).
# İşlətmə: ~/.venvs/esrgan/bin/python tools/upscale.py giriş.png çıxış.png
# Modellər: ~/.cache/esrgan/realesr-general-{x4v3,wdn-x4v3}.pth (github.com/xinntao/Real-ESRGAN v0.2.5.0)
import pathlib, sys
import numpy as np, torch
from torch import nn
from torch.nn import functional as F
from PIL import Image

MODELS = pathlib.Path.home() / '.cache/esrgan'
DN = 0.3  # denoise gücü: 1 = realesr-general-x4v3 (krujevanı yumşaldır), 0 = wdn (səs-küy qalır)
TILE, PAD = 256, 16  # 3 GB RAM üçün kafel-kafel işləyir


class SRVGGNetCompact(nn.Module):  # Real-ESRGAN-ın kompakt arxitekturası (basicsr-siz)
    def __init__(self, feat=64, convs=32, scale=4):
        super().__init__()
        self.scale = scale
        b = [nn.Conv2d(3, feat, 3, 1, 1), nn.PReLU(feat)]
        for _ in range(convs):
            b += [nn.Conv2d(feat, feat, 3, 1, 1), nn.PReLU(feat)]
        b += [nn.Conv2d(feat, 3 * scale * scale, 3, 1, 1)]
        self.body = nn.ModuleList(b)
        self.up = nn.PixelShuffle(scale)

    def forward(self, x):
        out = x
        for m in self.body:
            out = m(out)
        return self.up(out) + F.interpolate(x, scale_factor=self.scale, mode='nearest')


def load():
    net = SRVGGNetCompact()
    a, b = (torch.load(MODELS / f, map_location='cpu', weights_only=True)['params']
            for f in ('realesr-general-x4v3.pth', 'realesr-general-wdn-x4v3.pth'))
    net.load_state_dict({k: DN * a[k] + (1 - DN) * b[k] for k in a})  # Real-ESRGAN-ın -dn qarışığı
    return net.eval()


@torch.inference_mode()
def upscale(net, img):
    x = torch.from_numpy(np.asarray(img.convert('RGB'), np.float32) / 255).permute(2, 0, 1)[None]
    _, _, h, w = x.shape
    s = net.scale
    out = np.empty((h * s, w * s, 3), np.uint8)  # uint8 bufer: float tensordan 4x az yaddaş
    for y in range(0, h, TILE):
        for x0 in range(0, w, TILE):
            y1, x1 = min(y + TILE, h), min(x0 + TILE, w)
            py, px = max(y - PAD, 0), max(x0 - PAD, 0)
            t = net(x[:, :, py:min(y1 + PAD, h), px:min(x1 + PAD, w)])
            t = t[0, :, (y - py) * s:(y - py + y1 - y) * s, (x0 - px) * s:(x0 - px + x1 - x0) * s]
            out[y * s:y1 * s, x0 * s:x1 * s] = (t.clamp(0, 1).permute(1, 2, 0) * 255).round().byte().numpy()
    return Image.fromarray(out)


if __name__ == '__main__':
    torch.set_num_threads(8)
    src, dst = sys.argv[1], sys.argv[2]
    img = Image.open(src)
    # saytın ən böyük ölçüsü 1400px: artıq ondan enli şəkli böyütmək yalnız yaddaş yeyir
    (img if img.width >= 1400 else upscale(load(), img)).save(dst)
