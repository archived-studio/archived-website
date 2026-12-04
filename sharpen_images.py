
from PIL import Image, ImageFilter, ImageEnhance
from pathlib import Path

SOURCE = Path("public/images")
OUTPUT = SOURCE / "sharp"

OUTPUT.mkdir(exist_ok=True)

# Prefer original PNG/JPG files over previously compressed WebP files.
extensions = {".png", ".jpg", ".jpeg", ".webp"}
files = [
    p for p in SOURCE.glob("bd-collection-*")
    if p.suffix.lower() in extensions
]

# Avoid processing duplicate versions of the same image.
priority = {".png": 0, ".jpg": 1, ".jpeg": 2, ".webp": 3}
selected = {}

for file in files:
    key = file.stem
    if key not in selected or priority[file.suffix.lower()] < priority[selected[key].suffix.lower()]:
        selected[key] = file

for name, path in selected.items():
    with Image.open(path) as original:
        image = original.convert("RGB")

        # Upscale smaller images to a consistent 1800px width.
        target_width = max(image.width, 1800)

        if image.width < target_width:
            target_height = round(image.height * target_width / image.width)
            image = image.resize(
                (target_width, target_height),
                Image.Resampling.LANCZOS
            )

        # Apply controlled sharpening.
        image = image.filter(
            ImageFilter.UnsharpMask(
                radius=1.4,
                percent=140,
                threshold=3
            )
        )

        output_path = OUTPUT / f"{name}.webp"

        image.save(
            output_path,
            "WEBP",
            quality=94,
            method=6
        )

        print(f"Processed: {output_path} | {image.width}x{image.height}")

print("\nImage processing complete.")
