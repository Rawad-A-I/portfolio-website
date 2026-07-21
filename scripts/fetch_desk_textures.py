"""Download CC0 desk wood PBR maps into public/textures/desk."""

from __future__ import annotations

import os
import shutil
import ssl
import urllib.request
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "textures", "desk")
SCRATCH = os.path.join(ROOT, "blender", "textures", "desk_scratch")

UA = "Mozilla/5.0 (compatible; portfolio-texture-fetch/1.0)"


def download(url: str, dest: str, timeout: int = 180) -> None:
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    ctx = ssl.create_default_context()
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    print(f"GET {url}", flush=True)
    with urllib.request.urlopen(req, context=ctx, timeout=timeout) as r, open(
        dest, "wb"
    ) as f:
        while True:
            chunk = r.read(256 * 1024)
            if not chunk:
                break
            f.write(chunk)
    print(f"  -> {dest} ({os.path.getsize(dest) // 1024} KB)", flush=True)


def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(SCRATCH, exist_ok=True)

    # Prefer Polyhaven wood_table_001 (furniture-scale oak); fall back to ambientCG.
    poly = {
        "wood_diff_2k.jpg": (
            "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/"
            "wood_table_001/wood_table_001_diff_2k.jpg"
        ),
        "wood_nor_gl_2k.jpg": (
            "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/"
            "wood_table_001/wood_table_001_nor_gl_2k.jpg"
        ),
        "wood_rough_2k.jpg": (
            "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/"
            "wood_table_001/wood_table_001_rough_2k.jpg"
        ),
        "wood_ao_2k.jpg": (
            "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/"
            "wood_table_001/wood_table_001_ao_2k.jpg"
        ),
    }

    poly_ok = True
    for name, url in poly.items():
        try:
            download(url, os.path.join(OUT, name))
        except Exception as e:
            print(f"  ERR polyhaven: {e}", flush=True)
            poly_ok = False
            break

    source_note = "Polyhaven wood_table_001"
    if not poly_ok:
        print("Falling back to ambientCG Wood051 2K JPG...", flush=True)
        source_note = "ambientCG Wood051"
        zip_path = os.path.join(SCRATCH, "Wood051_2K-JPG.zip")
        download("https://ambientcg.com/get?file=Wood051_2K-JPG.zip", zip_path)
        extract = os.path.join(SCRATCH, "Wood051")
        with zipfile.ZipFile(zip_path) as zf:
            zf.extractall(extract)

        found: dict[str, str] = {}
        for root, _, files in os.walk(extract):
            for f in files:
                path = os.path.join(root, f)
                low = f.lower()
                if "color" in low and "wood_diff_2k.jpg" not in found:
                    found["wood_diff_2k.jpg"] = path
                elif "normalgl" in low:
                    found["wood_nor_gl_2k.jpg"] = path
                elif "roughness" in low:
                    found["wood_rough_2k.jpg"] = path
                elif "ambientocclusion" in low or low.endswith("_ao.jpg"):
                    found["wood_ao_2k.jpg"] = path

        for out_name, src in found.items():
            dest = os.path.join(OUT, out_name)
            shutil.copy2(src, dest)
            print(f"  copied {src} -> {dest}", flush=True)

    print(f"Done. Source: {source_note}", flush=True)


if __name__ == "__main__":
    main()
