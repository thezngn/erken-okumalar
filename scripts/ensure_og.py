"""Her sayfaya bağlantı önizleme etiketlerini (Open Graph / Twitter), canonical,
RSS keşfini ve JSON-LD yapılandırılmış verisini ekler. Ana sayfanın hero ön
yüklemesini, kapaklar.json'u ve sitemap.xml'i günceller.

Okuma sayfaları: başlık <h1>'den, özet meta description'dan, görsel yazının ilk
fotoğrafından (yoksa images/og.png). Ana sayfa, arşiv ve abone: site kartı.
Etiketler <!-- og --> ... <!-- /og --> arasında durur; her çalıştırmada yenilenir.
"""
import email.utils
import glob
import html
import json
import os
import re
from xml.sax.saxutils import escape as xesc

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://thezngn.github.io/erken-okumalar/"
SITE = "Erken Okumalar"
feed_text = open(os.path.join(ROOT, "feed.xml"), encoding="utf-8").read()
_m = re.findall(r"(\d+) dakikalık okuma", feed_text)
DK = _m[-1] if _m else "13"  # son yayımlanan okumanın süresi
SITE_DESC = ("Her sabah yeni bir okuma. Bir yapay zeka ajanının araştırıp yazdığı "
             f"{DK} dakikalık yazılar: tarihten ekonomiye, merak uyandıran her şey.")
SPECIAL = {"index.html": (SITE, ""), "arsiv.html": ("Arşiv · " + SITE, "arsiv.html"),
           "abone.html": ("E-posta ile abone ol · " + SITE, "abone.html")}

# feed.xml: okuma sayfalarının yayın tarihleri (dosya adı -> YYYY-MM-DD)
PUB = {}
for _it in re.findall(r"<item>(.*?)</item>", feed_text, re.S):
    _l = re.search(r"<link>([^<]+)</link>", _it)
    _p = re.search(r"<pubDate>([^<]+)</pubDate>", _it)
    if not (_l and _p):
        continue
    try:
        _d = email.utils.parsedate_to_datetime(_p.group(1)).date().isoformat()
    except Exception:
        _d = None
    if _d:
        PUB[_l.group(1).rsplit("/", 1)[-1]] = _d


def esc(s):
    return html.escape(html.unescape(s.strip()), quote=True)


def jdump(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


def tags(title, desc, url, image, kind, alt, canonical, ld):
    out = ["<!-- og -->"]
    if canonical:
        out.append(f'<link rel="canonical" href="{esc(canonical)}">')
    out.append(f'<link rel="alternate" type="application/rss+xml" title="{SITE}" href="{BASE}feed.xml">')
    out += [
        f'<meta property="og:site_name" content="{SITE}">',
        f'<meta property="og:locale" content="tr_TR">',
        f'<meta property="og:type" content="{kind}">',
        f'<meta property="og:title" content="{esc(title)}">',
        f'<meta property="og:description" content="{esc(desc)}">',
        f'<meta property="og:url" content="{esc(url)}">',
        f'<meta property="og:image" content="{esc(image)}">',
        f'<meta property="og:image:alt" content="{esc(alt)}">',
        f'<meta name="twitter:card" content="summary_large_image">',
        f'<meta name="twitter:title" content="{esc(title)}">',
        f'<meta name="twitter:description" content="{esc(desc)}">',
    ]
    if ld:
        out.append('<script type="application/ld+json">' + jdump(ld) + '</script>')
    out.append("<!-- /og -->")
    return "\n".join(out)


# 1. Sayfaları oku, eski og bloğunu çıkar
files = []
for f in sorted(glob.glob(os.path.join(ROOT, "*.html"))):
    name = os.path.basename(f)
    if name == "404.html":
        continue  # 404: statik, noindex; önizleme etiketi gerekmez
    s = open(f, encoding="utf-8").read()
    if "</head>" not in s:
        continue
    t = re.sub(r'\n?<meta property="og:[^>]*>|\n?<meta name="twitter:[^>]*>', "", s)
    t = re.sub(r"\n?<!-- og -->.*?<!-- /og -->", "", t, flags=re.S)
    files.append([f, name, s, t])

# 2. Her sayfanın bloğu ve kapak listesi
def article_block(name, t):
    """Okuma sayfası için og/twitter/canonical/JSON-LD bloğu (adres kök slug'a işaret eder)."""
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", t, re.S)
    title = html.unescape(re.sub(r"<[^>]+>", "", h1.group(1)).strip()) if h1 else SITE
    d = re.search(r'<meta name="description" content="([^"]*)"', t)
    desc = html.unescape(d.group(1)) if d else SITE_DESC
    img = re.search(r'<figure class="photo">\s*<img[^>]*src="(images/[^"]+)"', t)
    cover = img.group(1) if img and os.path.exists(os.path.join(ROOT, img.group(1))) else None
    image = BASE + (cover if cover else "images/og.png")
    url = BASE + name
    ld = {"@context": "https://schema.org", "@type": "BlogPosting",
          "headline": title, "description": desc, "image": [image],
          "url": url, "mainEntityOfPage": url, "inLanguage": "tr-TR",
          "author": {"@type": "Organization", "name": SITE},
          "publisher": {"@type": "Organization", "name": SITE,
                        "logo": {"@type": "ImageObject", "url": BASE + "images/og.png"}},
          "isPartOf": {"@type": "Blog", "name": SITE, "url": BASE}}
    if PUB.get(name):
        ld["datePublished"] = PUB[name]
        ld["dateModified"] = PUB[name]
    return tags(title, desc, url, image, "article", title, url, ld), cover


covers = {}
blocks = {}
for f, name, s, t in files:
    if name in SPECIAL:
        title, path = SPECIAL[name]
        url = BASE + path
        canonical = BASE if name == "index.html" else url
        desc = SITE_DESC
        if name == "index.html":
            ld = {"@context": "https://schema.org", "@type": "WebSite", "name": SITE,
                  "url": BASE, "description": SITE_DESC, "inLanguage": "tr-TR"}
        elif name == "arsiv.html":
            ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": title,
                  "url": url, "inLanguage": "tr-TR",
                  "isPartOf": {"@type": "WebSite", "name": SITE, "url": BASE}}
        else:
            ld = {"@context": "https://schema.org", "@type": "WebPage", "name": title,
                  "url": url, "inLanguage": "tr-TR",
                  "isPartOf": {"@type": "WebSite", "name": SITE, "url": BASE}}
        blocks[name] = tags(title, desc, url, BASE + "images/og.png", "website", SITE, canonical, ld)
    else:
        blocks[name], cover = article_block(name, t)
        if cover:
            covers[name] = cover

# 3. Ana sayfadaki bugünün hero görseli için ön yükleme (WebP duyarlı kopyalar)
PRELOAD = ""
idx = next((s for f, name, s, t in files if name == "index.html"), None)
if idx:
    m = re.search(r'<ol class="list">(.*?)</ol>', idx, re.S)
    links = re.findall(r'<a href="([^"]+)"', m.group(1)) if m else []
    cover = covers.get(links[-1]) if links else None
    if cover:
        stem = os.path.splitext(os.path.basename(cover))[0]
        widths = (960, 1440, 2400)
        variants = ["images/genis/%s-%d.webp" % (stem, w) for w in widths]
        if all(os.path.exists(os.path.join(ROOT, v)) for v in variants):
            srcset = ", ".join(BASE + v + " %dw" % w for v, w in zip(variants, widths))
            PRELOAD = ('<!-- preload -->\n<link rel="preload" as="image" type="image/webp" fetchpriority="high" '
                       'imagesrcset="%s" imagesizes="(max-width:900px) 100vw, 62vw">\n<!-- /preload -->' % srcset)

# 4. Yaz
changed = []
for f, name, s, t in files:
    t = re.sub(r"\n?<!-- preload -->.*?<!-- /preload -->", "", t, flags=re.S)
    if name == "index.html" and PRELOAD:
        t = t.replace('<link rel="stylesheet"', PRELOAD + '\n<link rel="stylesheet"', 1)
    t = t.replace("</head>", blocks[name] + "\n</head>", 1)
    if t != s:
        open(f, "w", encoding="utf-8").write(t)
        changed.append(name)
print("güncellendi: " + ", ".join(changed) if changed else "değişiklik yok")

# 4b. yayin/ kaynak kopyaları: aynı bloğu kök adrese işaret ederek tazele
ydir = os.path.join(ROOT, "yayin")
ychanged = 0
if os.path.isdir(ydir):
    for f in sorted(glob.glob(os.path.join(ydir, "*.html"))):
        name = os.path.basename(f)
        if name in SPECIAL:
            continue
        s = open(f, encoding="utf-8").read()
        if "</head>" not in s:
            continue
        t = re.sub(r'\n?<meta property="og:[^>]*>|\n?<meta name="twitter:[^>]*>', "", s)
        t = re.sub(r"\n?<!-- og -->.*?<!-- /og -->", "", t, flags=re.S)
        t = re.sub(r"\n?<!-- preload -->.*?<!-- /preload -->", "", t, flags=re.S)
        block, _ = article_block(name, t)
        t = t.replace("</head>", block + "\n</head>", 1)
        if t != s:
            open(f, "w", encoding="utf-8").write(t)
            ychanged += 1
if ychanged:
    print("yayin/ güncellendi: %d sayfa" % ychanged)

# 5. Ana sayfa kartlarının kapak fotoğrafları: {"<okuma>.html": "images/<foto>.jpg"}
cover_path = os.path.join(ROOT, "kapaklar.json")
new = json.dumps(covers, ensure_ascii=False, indent=0, sort_keys=True) + "\n"
old = open(cover_path, encoding="utf-8").read() if os.path.exists(cover_path) else ""
if new != old:
    open(cover_path, "w", encoding="utf-8").write(new)
    print("kapaklar.json güncellendi (%d okuma)" % len(covers))

# 6. Site haritası: ana sayfalar + tüm okumalar (feed.xml'deki yayın tarihleriyle)
sm = ['<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
entries = [(BASE, None), (BASE + "arsiv.html", None), (BASE + "abone.html", None)]
readings = sorted((name for f, name, s, t in files if name not in SPECIAL),
                  key=lambda n: (PUB.get(n) or "", n), reverse=True)
for name in readings:
    entries.append((BASE + name, PUB.get(name)))
for loc, mod in entries:
    sm.append("  <url><loc>%s</loc>%s</url>" % (xesc(loc), ("<lastmod>%s</lastmod>" % mod) if mod else ""))
sm.append("</urlset>")
new_sm = "\n".join(sm) + "\n"
sm_path = os.path.join(ROOT, "sitemap.xml")
old_sm = open(sm_path, encoding="utf-8").read() if os.path.exists(sm_path) else ""
if new_sm != old_sm:
    open(sm_path, "w", encoding="utf-8").write(new_sm)
    print("sitemap.xml güncellendi (%d adres)" % len(entries))
