"""Download CC0 door wood + metal PBR maps into public/textures/door."""

from __future__ import annotations

import os
import ssl
import urllib.request
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "textures", "door")
SCRATCH = os.path.join(ROOT, "blender", "textures", "door_scratch")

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

    poly = {
        "wood_diff_2k.jpg": (
            "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/"
            "oak_veneer_01/oak_veneer_01_diff_2k.jpg"
        ),
        "wood_nor_gl_2k.jpg": (
            "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/"
            "oak_veneer_01/oak_veneer_01_nor_gl_2k.jpg"
        ),
        "wood_rough_2k.jpg": (
            "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/"
            "oak_veneer_01/oak_veneer_01_rough_2k.jpg"
        ),
        "wood_ao_2k.jpg": (
            "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/"
            "oak_veneer_01/oak_veneer_01_ao_2k.jpg"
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

    if not poly_ok:
        print("Falling back to ambientCG Wood062 2K JPG...", flush=True)
        zip_path = os.path.join(SCRATCH, "Wood062_2K-JPG.zip")
        download("https://ambientcg.com/get?file=Wood062_2K-JPG.zip", zip_path)
        extract = os.path.join(SCRATCH, "Wood062")
        with zipfile.ZipFile(zip_path) as zf:
            zf.extractall(extract)
        mapping = {
            "Color.jpg": "wood_diff_2k.jpg",
            "NormalGL.jpg": "wood_nor_gl_2k.jpg",
            "Roughness.jpg": "wood_rough_2k.jpg",
            "AmbientOcclusion.jpg": "wood_ao_2k.jpg",
        }
        # Files may be named Wood062_2K-JPG_Color.jpg etc.
        found: dict[str, str] = {}
        for root, _, files in os.walk(extract):
            for f in files:
                for suffix, out_name in mapping.items():
                    if f.endswith(suffix) or f.endswith("_" + suffix):
                        found[out_name] = os.path.join(root, f)
        # Also match Color without AO naming variants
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
        import shutil

        for out_name, src in found.items():
            dest = os.path.join(OUT, out_name)
            shutil.copy2(src, dest)
            print(f"  copied {src} -> {dest}", flush=True)

    # Brass/gold metal already downloaded as Metal032 — promote 1K JPGs
    metal_src = os.path.join(SCRATCH, "Metal032")
    metal_map = {
        "Metal032_1K-JPG_Color.jpg": "brass_diff_1k.jpg",
        "Metal032_1K-JPG_NormalGL.jpg": "brass_nor_gl_1k.jpg",
        "Metal032_1K-JPG_Roughness.jpg": "brass_rough_1k.jpg",
        "Metal032_1K-JPG_Metalness.jpg": "brass_metal_1k.jpg",
    }
    import shutil

    for src_name, out_name in metal_map.items():
        src = os.path.join(metal_src, src_name)
        if os.path.isfile(src):
            dest = os.path.join(OUT, out_name)
            shutil.copy2(src, dest)
            print(f"metal {out_name} ({os.path.getsize(dest) // 1024} KB)", flush=True)
        else:
            print(f"missing metal source {src}", flush=True)


if __name__ == "__main__":
    main()
