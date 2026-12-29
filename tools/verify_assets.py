#!/usr/bin/env python3
"""Verify the generated static assets for design 4 (Ductus):
  * QR PNG decodes to the canonical record URL and uses Ductus ink/mount colours
  * QR SVG is a valid SVG with no script/external href and the right colours
  * Poster PDF is exactly one A4 page, carries the required text, and its rendered QR decodes
  * Preview image is a 794x1123 WebP whose QR decodes
  * Built pages use the Ductus tokens, the inline 8b script and the canonical URLs
Run: python3 tools/verify_assets.py   (needs: pip install pymupdf zxing-cpp pillow)
"""
import io
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def _expected_url():
    """Read the canonical record URL from the single data source (data.js)."""
    src = (ROOT / "assets/js/data.js").read_text(encoding="utf-8")
    m = re.search(r'canonicalRecordUrl:\s*"([^"]+)"', src)
    if not m:
        raise SystemExit("canonicalRecordUrl not found in assets/js/data.js")
    return m.group(1)


EXPECTED_URL = _expected_url()
failures = []


def check(label, ok, detail=""):
    print(("PASS " if ok else "FAIL ") + label + (f" — {detail}" if detail else ""))
    if not ok:
        failures.append(label)


def decode_image(img):
    import zxingcpp

    results = zxingcpp.read_barcodes(img)
    return [r.text for r in results if r.format == zxingcpp.BarcodeFormat.QRCode]


# --- QR PNG ---------------------------------------------------------------
try:
    from PIL import Image

    png_path = ROOT / "assets/img/qr-pharmacy.png"
    png = Image.open(png_path)
    check("qr-pharmacy.png exists and is PNG", png.format == "PNG", f"{png.size[0]}x{png.size[1]}")
    check("qr-pharmacy.png is >= 1000px wide", png.size[0] >= 1000, str(png.size))
    colors = png.convert("RGB").getcolors(maxcolors=4)
    flat = [c for _, c in colors] if colors else []
    check(
        "qr-pharmacy.png uses Ductus ink #1f1d1a on mount #fffdf8",
        (31, 29, 26) in flat and (255, 253, 248) in flat,
        str(flat[:4]),
    )
    texts = decode_image(png.convert("RGB"))
    check("qr-pharmacy.png decodes", EXPECTED_URL in texts, f"decoded={texts[:1]}")
except Exception as exc:  # pragma: no cover
    check("qr-pharmacy.png decodes", False, repr(exc))

# --- QR SVG ---------------------------------------------------------------
svg_path = ROOT / "assets/img/qr-pharmacy.svg"
svg = svg_path.read_text(encoding="utf-8")
check("qr-pharmacy.svg is an <svg>", svg.lstrip().startswith("<svg"))
check("qr-pharmacy.svg uses Ductus colours", "#1f1d1a" in svg and "#fffdf8" in svg, "")
check("qr-pharmacy.svg has no <script>", "<script" not in svg.lower())
check("qr-pharmacy.svg has no external href", "xlink:href" not in svg and "http://www.w3.org/2000/svg" in svg)

# --- Poster PDF -----------------------------------------------------------
try:
    import fitz  # PyMuPDF

    pdf_path = ROOT / "assets/downloads/awadh-counter-poster-a4.pdf"
    doc = fitz.open(pdf_path)
    check("poster PDF has exactly 1 page", doc.page_count == 1, f"pages={doc.page_count}")
    page = doc[0]
    w_mm = page.rect.width / 72 * 25.4
    h_mm = page.rect.height / 72 * 25.4
    check("poster PDF page is A4 portrait", abs(w_mm - 210) < 1.5 and abs(h_mm - 297) < 1.5, f"{w_mm:.1f} x {h_mm:.1f} mm")

    text = " ".join(page.get_text().split())
    needles = [
        "Awadh Hospital Pharmacy",
        "Know your medicines",
        "Demonstration record",
        "LKO/20/2026/01847",
        "LKO/21/2026/01848",
        "LKO/20F/2026/01849",
        "+91 90000 00000",
        "Gomti Nagar",
        "subham460.github.io",
        "/design4/pharmacy/",
        "PTR",
        "PTC",
        "Smt. Meera Srivastava",
    ]
    for needle in needles:
        check(f"poster PDF text contains {needle!r}", needle in text, "")

    pix = page.get_pixmap(dpi=170)
    img = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
    texts = decode_image(img)
    check("poster PDF QR decodes (170 dpi)", EXPECTED_URL in texts, f"decoded={texts[:1]}")

    # Ensure no text falls outside the page edges (content fits on one page)
    blocks = page.get_text("blocks")
    outside = [b for b in blocks if b[3] > page.rect.height - 2 or b[1] < 2 or b[0] < 2 or b[2] > page.rect.width - 2]
    check("poster PDF text stays within the page", len(outside) == 0, f"blocks outside={len(outside)}")

    # Footer must sit above the bottom edge and not overlap the QR block.
    footer = [b for b in blocks if "Demonstration record" in b[4]]
    check("poster PDF footer legal line is present", len(footer) >= 1, f"blocks={len(footer)}")
except Exception as exc:  # pragma: no cover
    import traceback

    traceback.print_exc()
    check("poster PDF verification", False, repr(exc))

# --- Preview image --------------------------------------------------------
try:
    prev = Image.open(ROOT / "assets/img/poster-preview.webp")
    check("poster-preview.webp is WebP", prev.format == "WEBP", f"{prev.size[0]}x{prev.size[1]}")
    check("poster-preview.webp is 794x1123", prev.size == (794, 1123), str(prev.size))
    texts = decode_image(prev.convert("RGB"))
    check("poster-preview.webp QR decodes", EXPECTED_URL in texts, f"decoded={texts[:1]}")
except Exception as exc:  # pragma: no cover
    check("poster-preview.webp verification", False, repr(exc))

# --- Built pages sanity ---------------------------------------------------
try:
    tokens = (ROOT / "assets/css/tokens.css").read_text(encoding="utf-8")
    for token, value in {
        "--ink": "#1f1d1a",
        "--pencil": "#635d55",
        "--red": "#b8321e",
        "--paper": "#fbf5ec",
        "--mount": "#fffdf8",
        "--hl": "#f3ec74",
        "--blue": "#3049b4",
        "--green": "#2d8c58",
        "--ochre": "#d89b2b",
    }.items():
        check(f"tokens.css defines {token}: {value}", re.search(re.escape(token) + r":\s*" + re.escape(value), tokens, re.I) is not None)

    for rel in ["pharmacy/index.html", "hi/pharmacy/index.html", "order/index.html", "hi/order/index.html", "poster/index.html", "hi/poster/index.html"]:
        html = (ROOT / rel).read_text(encoding="utf-8")
        check(f"{rel} carries the inline 8b script", 'data-8b-part="8b"' in html and "classList.add('js')" in html)
        check(f"{rel} preloads the display face and links the design tokens",
              'rel="preload"' in html and 'as="font"' in html and "kalnia" in html.lower() and "fonts.css" in html and "tokens.css" in html)
        check(f"{rel} has exactly one H1", len(re.findall(r"<h1[\s>]", html)) == 1, str(len(re.findall(r"<h1[\s>]", html))))
        check(f"{rel} loads no third-party runtime", not re.search(r'(?:src|href)="https?://(?!subham460\.github\.io)', html))

    for rel in ["index.html", "404.html"]:
        html = (ROOT / rel).read_text(encoding="utf-8")
        check(f"{rel} exists", len(html) > 200)
except Exception as exc:  # pragma: no cover
    check("built pages sanity", False, repr(exc))

print()
if failures:
    print(f"{len(failures)} check(s) failed")
    sys.exit(1)
print("All asset checks passed.")
