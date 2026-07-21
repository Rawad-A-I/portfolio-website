# Desk PBR textures

Web-ready maps used by `components/room/objects/Desk.tsx`.

## Wood (desktop, apron, legs, drawers)

| File | Map |
|------|-----|
| `wood_diff_2k.jpg` | Albedo / Color |
| `wood_nor_gl_2k.jpg` | Normal (OpenGL) |
| `wood_rough_2k.jpg` | Roughness |

- **Source:** [Wood 051](https://ambientcg.com/view?id=Wood051) on ambientCG  
- **License:** [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) (see [ambientCG license](https://docs.ambientcg.com/license/))  
- **Resolution:** 2K JPG (recompressed for web)  
- **Note:** Ambient occlusion is not included in this ambientCG JPG pack; materials omit `aoMap`. Polyhaven `wood_table_001` was preferred initially but its CDN was unreachable from this environment.

## Notes

Scratch downloads may live under `blender/textures/desk_scratch/` and are not required at runtime. Fetch script: `scripts/fetch_desk_textures.py`.
