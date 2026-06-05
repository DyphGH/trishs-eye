"""Generate PWA icons and WhatsApp/OG share image for Trish's Eye."""
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont
except ImportError:
    import subprocess
    import sys

    subprocess.check_call([sys.executable, "-m", "pip", "install", "pillow", "-q"])
    from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "images"
ICONS = ROOT / "assets" / "icons"
ICONS.mkdir(parents=True, exist_ok=True)

GOLD = (212, 175, 55)
DARK = (17, 17, 17)
BLUE = (6, 64, 111)
WHITE = (255, 255, 255)


def load(path: str) -> Image.Image:
    return Image.open(IMG / path).convert("RGBA")


def goldify_logo(img: Image.Image) -> Image.Image:
    pixels = img.convert("RGBA").load()
    w, h = img.size
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    opx = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if a < 20:
                continue
            if r + g + b > 70:
                strength = min(255, int((r + g + b) / 1.2))
                opx[x, y] = (
                    min(255, GOLD[0] + (r // 8)),
                    min(255, GOLD[1] + (g // 10)),
                    min(255, GOLD[2] + (b // 12)),
                    max(a, strength),
                )
    return out


def crop_to_content(img: Image.Image, threshold: int = 24) -> Image.Image:
    gray = img.convert("L")
    mask = gray.point(lambda p: 255 if p > threshold else 0)
    bbox = mask.getbbox()
    if not bbox:
        return img
    return img.crop(bbox)


def fit_cover(img: Image.Image, size: tuple[int, int]) -> Image.Image:
    target_w, target_h = size
    scale = max(target_w / img.width, target_h / img.height)
    resized = img.resize((int(img.width * scale), int(img.height * scale)), Image.Resampling.LANCZOS)
    left = (resized.width - target_w) // 2
    top = (resized.height - target_h) // 2
    return resized.crop((left, top, left + target_w, top + target_h))


def paste_center(canvas: Image.Image, overlay: Image.Image, max_w: int, max_h: int, y_offset: int = 0) -> None:
    ratio = min(max_w / overlay.width, max_h / overlay.height)
    w = int(overlay.width * ratio)
    h = int(overlay.height * ratio)
    item = overlay.resize((w, h), Image.Resampling.LANCZOS)
    x = (canvas.width - w) // 2
    y = (canvas.height - h) // 2 + y_offset
    canvas.paste(item, (x, y), item)


def script_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "C:/Windows/Fonts/segoesc.ttf",
        "C:/Windows/Fonts/ITCEDSCR.TTF",
        "C:/Windows/Fonts/BRUSHSCI.TTF",
        "C:/Windows/Fonts/PALSCRI.TTF",
    ]
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def make_icon(size: int) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), DARK + (255,))
    draw = ImageDraw.Draw(canvas)

    pad = max(8, size // 16)
    draw.rounded_rectangle(
        (pad, pad, size - pad, size - pad),
        radius=max(12, size // 8),
        outline=GOLD + (255,),
        width=max(2, size // 64),
    )

    if size >= 48:
        inner = pad + max(6, size // 12)
        if inner < size - inner:
            draw.rounded_rectangle(
                (inner, inner, size - inner, size - inner),
                radius=max(6, size // 12),
                fill=(28, 24, 18, 255),
            )

    if size >= 64:
        glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        gdraw = ImageDraw.Draw(glow)
        gdraw.ellipse(
            (size * 0.2, size * 0.2, size * 0.8, size * 0.8),
            outline=GOLD + (55,),
            width=max(1, size // 70),
        )
        canvas = Image.alpha_composite(canvas, glow)
        draw = ImageDraw.Draw(canvas)

    font_main = script_font(max(10, int(size * 0.17)))
    font_sub = script_font(max(8, int(size * 0.11)))

    line1 = "Trish's"
    line2 = "eye"
    bbox1 = draw.textbbox((0, 0), line1, font=font_main)
    bbox2 = draw.textbbox((0, 0), line2, font=font_sub)
    w1, h1 = bbox1[2] - bbox1[0], bbox1[3] - bbox1[1]
    w2, h2 = bbox2[2] - bbox2[0], bbox2[3] - bbox2[1]
    total_h = h1 + h2 + size * 0.04
    y = (size - total_h) / 2
    draw.text(((size - w1) / 2, y), line1, fill=GOLD + (255,), font=font_main)
    draw.text(((size - w2) / 2, y + h1 + size * 0.02), line2, fill=GOLD + (230,), font=font_sub)

    return canvas


def make_share_image() -> Image.Image:
    w, h = 1200, 630
    bg = fit_cover(load("fundo.webp"), (w, h)).convert("RGBA")

    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    draw.rectangle((0, 0, w, h), fill=(10, 10, 10, 120))
    draw.rectangle((0, h - 180, w, h), fill=(17, 17, 17, 210))

    canvas = Image.alpha_composite(bg, overlay)

    title = load("title.png")
    paste_center(canvas, title, 520, 120, y_offset=-150)

    art = fit_cover(load("r1.webp"), (340, 340))
    art = art.resize((300, 300), Image.Resampling.LANCZOS)
    shadow = Image.new("RGBA", (320, 320), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.rounded_rectangle((10, 10, 310, 310), radius=18, fill=(0, 0, 0, 90))
    shadow = shadow.filter(ImageFilter.GaussianBlur(8))
    canvas.paste(shadow, (w - 360, 120), shadow)
    canvas.paste(art, (w - 350, 130))

    try:
        font_title = ImageFont.truetype("arial.ttf", 34)
        font_sub = ImageFont.truetype("ariali.ttf", 26)
        font_small = ImageFont.truetype("arial.ttf", 20)
    except OSError:
        font_title = ImageFont.load_default()
        font_sub = font_title
        font_small = font_title

    draw = ImageDraw.Draw(canvas)
    draw.text((60, h - 130), "Trish's Eye", fill=GOLD + (255,), font=font_title)
    draw.text(
        (60, h - 88),
        "Da imaginação ao quadro, da aventura à moldura",
        fill=WHITE + (230,),
        font=font_sub,
    )
    draw.text((60, h - 48), "Portfolio de arte em acrílico", fill=WHITE + (180,), font=font_small)

    gold_bar = Image.new("RGBA", (6, 90), GOLD + (255,))
    canvas.paste(gold_bar, (42, h - 132), gold_bar)
    return canvas.convert("RGB")


def save_png(img: Image.Image, path: Path) -> None:
    if img.mode == "RGBA":
        img.save(path, "PNG", optimize=True)
    else:
        img.save(path, "PNG", optimize=True)


def main() -> None:
    sizes = {
        "favicon-16.png": 16,
        "favicon-32.png": 32,
        "apple-touch-icon.png": 180,
        "icon-192.png": 192,
        "icon-512.png": 512,
    }

    for name, size in sizes.items():
        save_png(make_icon(size), ICONS / name)
        print(f"Created {name} ({size}x{size})")

    share = make_share_image()
    share.save(IMG / "og-share.jpg", "JPEG", quality=92, optimize=True)
    share.save(IMG / "og-share.png", "PNG", optimize=True)
    print("Created og-share.jpg and og-share.png (1200x630)")

    # favicon.ico with multiple sizes
    icon32 = Image.open(ICONS / "favicon-32.png")
    icon16 = Image.open(ICONS / "favicon-16.png")
    icon32.save(ICONS / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32)], append_images=[icon16])
    print("Created favicon.ico")


if __name__ == "__main__":
    main()
