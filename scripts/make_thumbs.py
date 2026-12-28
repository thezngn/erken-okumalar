"""images/ içindeki fotoğrafların küçük, geniş ve duyarlı WebP kopyalarını üretir.

- images/kucuk/: ana sayfa ve arşiv kartları için en fazla 900 px JPEG (kalite 78).
- images/genis/: bugün bloğu için en fazla 2400 px JPEG (kalite 84) ve 960/1440/2400 px
  WebP kopyaları (<ad>-960.webp ...); <picture> WebP'yi, geniş JPEG yedek kalır.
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

    # Bugün bloğu için duyarlı WebP kopyaları: 960, 1440, 2400 px (<ad>-960.webp ...).
    # <picture> kaynağı bunları kullanır; geniş JPEG kopya yedek kalır.
    made_webp = 0
    for path in sorted(glob.glob(os.path.join(SRC, "*.jpg"))):
        stem = os.path.splitext(os.path.basename(path))[0]
        wide_src = os.path.join(wide, os.path.basename(path))
        src = wide_src if os.path.exists(wide_src) and os.path.getsize(wide_src) > 0 else path
        for w in (960, 1440, 2400):
            dest = os.path.join(wide, "%s-%d.webp" % (stem, w))
            if os.path.exists(dest) and os.path.getsize(dest) > 0:
                continue
            with Image.open(src) as im:
                im = im.convert("RGB")
                if im.width > w:
                    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
                im.save(dest, "WEBP", quality=78, method=4)
            made_webp += 1
            print("webp kopya: " + os.path.basename(dest))
    print("%d yeni webp kopya" % made_webp)


if __name__ == "__main__":
    main()
