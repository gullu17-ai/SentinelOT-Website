"""Write responsive WebP copies of the dashboard screenshots.

next.config.ts sets images.unoptimized (the site can also be exported statically), so
Next.js does not resize images. Run this after replacing any public/media/*-current.jpg:

    python3 scripts/make-screenshot-variants.py

Each screenshot gets <name>-640.webp, <name>-960.webp and <name>-1280.webp next to it.
The widths must match screenshotWidths in lib/content.ts. The JPGs stay as the fallback
and are still used by the full-size viewer and the social preview image.
"""
from pathlib import Path

from PIL import Image

WIDTHS = (640, 960, 1280)
MEDIA = Path(__file__).resolve().parent.parent / 'public' / 'media'

for source in sorted(MEDIA.glob('*-current.jpg')):
    with Image.open(source) as image:
        image = image.convert('RGB')
        for width in WIDTHS:
            height = round(image.height * width / image.width)
            resized = image if width == image.width else image.resize((width, height), Image.LANCZOS)
            target = source.with_name(f'{source.stem}-{width}.webp')
            resized.save(target, 'WEBP', quality=82, method=6)
            print(f'{target.relative_to(MEDIA.parent.parent)}  {target.stat().st_size // 1024} KB')
