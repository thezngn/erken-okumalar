"""images/ içindeki fotoğrafların küçük kopyalarını images/kucuk/ altına üretir.

Ana sayfa ve arşiv kartları bu kopyaları kullanır (en fazla 900 px genişlik, JPEG kalite 78).
Zaten var olan kopyaları atlar. Pillow gerekir: pip install pillow
"""
import glob
import os

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "images")
OUT = os.path.join(SRC, "kucuk")
WIDTH = 900
WIDE = 2400


def main():
    os.makedirs(OUT, exist_ok=True)
    made = 0
    for path in sorted(glob.glob(os.path.join(SRC, "*.jpg"))):
        dest = os.path.join(OUT, os.path.basename(path))
        if os.path.exists(dest) and os.path.getsize(dest) > 0:
            continue
        with Image.open(path) as im:
            im = im.convert("RGB")
            if im.width > WIDTH:
                im = im.resize((WIDTH, round(im.height * WIDTH / im.width)), Image.LANCZOS)
            im.save(dest, "JPEG", quality=78, optimize=True, progressive=True)
        made += 1
        print("küçük kopya: " + os.path.basename(path))
    print("%d yeni küçük kopya" % made)

    # Geniş kopya (bugün bloğu): fetch_images.py kaynaktan indiremediyse asıl dosyadan, en fazla 2400 px.
    wide = os.path.join(SRC, "genis")
    os.makedirs(wide, exist_ok=True)
    for path in sorted(glob.glob(os.path.join(SRC, "*.jpg"))):
        dest = os.path.join(wide, os.path.basename(path))
        if os.path.exists(dest) and os.path.getsize(dest) > 0:
            continue
        with Image.open(path) as im:
            im = im.convert("RGB")
            if im.width > WIDE:
                im = im.resize((WIDE, round(im.height * WIDE / im.width)), Image.LANCZOS)
            im.save(dest, "JPEG", quality=84, optimize=True, progressive=True)
        print("geniş kopya (asıl dosyadan): " + os.path.basename(path))


if __name__ == "__main__":
    main()
