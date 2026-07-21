# Door PBR textures

Web-ready maps used by `components/room/objects/Door.tsx`.

## Wood (door panels / frame)

| File | Map |
|------|-----|
| `wood_diff_2k.jpg` | Albedo / Color |
| `wood_nor_gl_2k.jpg` | Normal (OpenGL) |
| `wood_rough_2k.jpg` | Roughness |
| `wood_ao_2k.jpg` | Ambient occlusion |

- **Source:** [Wood 062](https://ambientcg.com/view?id=Wood062) on ambientCG  
- **License:** [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) (see [ambientCG license](https://docs.ambientcg.com/license/))  
- **Resolution:** 2K JPG (recompressed for web)

## Brass / metal (hinges + doorknob)

| File | Map |
|------|-----|
| `brass_diff_1k.jpg` | Albedo / Color |
| `brass_nor_gl_1k.jpg` | Normal (OpenGL) |
| `brass_rough_1k.jpg` | Roughness |
| `brass_metal_1k.jpg` | Metalness |

- **Source:** [Metal 032](https://ambientcg.com/view?id=Metal032) on ambientCG  
- **License:** [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)  
- **Resolution:** 1K JPG

## Notes

Polyhaven oak veneer was preferred initially (`oak_veneer_01`) but its CDN was unreachable from this environment; ambientCG Wood062 is an equivalent CC0 warm wood. Scratch downloads may live under `blender/textures/door_scratch/` and are not required at runtime.
