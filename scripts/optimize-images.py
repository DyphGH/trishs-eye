"""Compress artwork images to WebP and update project references."""
from __future__ import annotations

import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "assets" / "images"

# Small UI overlays stay as optimized PNG.
KEEP_PNG = {
    "pt.png",
    "eng.png",
    "title.png",
    "copyright.png",
    "sold.png",
    "og-share.png",
}

WEBP_QUALITY = 88
PNG_OPTIMIZE = True

TEXT_FILES = [
    ROOT / "index.html",
    ROOT / "js" / "app.js",
    ROOT / "css" / "styles.css",
]


def human_mb(num_bytes: int) -> float:
    return round(num_bytes / (1024 * 1024), 2)


def convert_image(path: Path) -> tuple[int, int, str]:
    before = path.stat().st_size

    if path.name in KEEP_PNG:
        img = Image.open(path)
        if img.mode not in ("RGB", "RGBA"):
            img = img.convert("RGBA" if "A" in img.getbands() else "RGB")
        img.save(path, optimize=PNG_OPTIMIZE, compress_level=9)
        after = path.stat().st_size
        return before, after, "png"

    img = Image.open(path)
    has_alpha = img.mode in ("RGBA", "LA") or ("transparency" in img.info)
    if has_alpha:
        img = img.convert("RGBA")
    else:
        img = img.convert("RGB")

    webp_path = path.with_suffix(".webp")
    img.save(webp_path, "WEBP", quality=WEBP_QUALITY, method=6)
    after = webp_path.stat().st_size
    path.unlink()
    return before, after, "webp"


def update_references(converted: dict[str, str]) -> None:
    for file_path in TEXT_FILES:
        if not file_path.exists():
            continue
        text = file_path.read_text(encoding="utf-8")
        original = text

        for png_name, new_ext in converted.items():
            stem = png_name[:-4]
            text = re.sub(
                rf"assets/images/{re.escape(stem)}\.png",
                f"assets/images/{stem}.{new_ext}",
                text,
                flags=re.IGNORECASE,
            )
            text = re.sub(
                rf"['\"]({re.escape(stem)})\.png['\"]",
                rf"'\1.{new_ext}'",
                text,
                flags=re.IGNORECASE,
            )

        if text != original:
            file_path.write_text(text, encoding="utf-8")


def main() -> None:
    total_before = 0
    total_after = 0
    converted: dict[str, str] = {}

    for png in sorted(IMG_DIR.glob("*.png")):
        before, after, ext = convert_image(png)
        total_before += before
        total_after += after
        converted[png.name.lower()] = ext
        saved = 100 - (after / before * 100) if before else 0
        print(f"{png.name:20} {human_mb(before):>7} MB -> {human_mb(after):>7} MB ({ext}, -{saved:.0f}%)")

    update_references(converted)

    print("-" * 52)
    print(f"TOTAL                {human_mb(total_before):>7} MB -> {human_mb(total_after):>7} MB")
    print(f"Saved {human_mb(total_before - total_after)} MB ({100 - total_after / total_before * 100:.0f}%)")


if __name__ == "__main__":
    main()
