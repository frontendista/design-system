# IBM Plex TrueType fonts

These 111 TTF files come from [IBM Plex at ba3013d](https://github.com/IBM/plex/tree/ba3013d72a8419a22c758cc51c44e04ac7ea565b/packages).
Only the paths and file names changed. The fonts use the [SIL Open Font License 1.1](../OFL.txt).

## Variable fonts

The `sans/`, `serif/` and `mono/` directories each contain two files.
Use `r.ttf` for upright text and `i.ttf` for italics.
Each file supports any weight from 100 to 700 on the `wght` axis.

| Weight | 100  | 200        | 300   | 400     | 450  | 500    | 600      | 700  |
| ------ | ---- | ---------- | ----- | ------- | ---- | ------ | -------- | ---- |
| Name   | Thin | ExtraLight | Light | Regular | Text | Medium | SemiBold | Bold |

Both Sans files also support widths from 85 to 100 on the `wdth` axis.
Use 85 for Sans Condensed and 100 for standard Sans.
For example, use `sans/i.ttf` with `wght` 700 and `wdth` 85 for Sans Condensed Bold Italic.

## Static fonts

IBM supplies these families only as static TTF files.
Each file contains one upright weight. For example, `sans-arabic/r700.ttf` is Bold.

| Directory                                          | Contents                                         | Files per directory |
| -------------------------------------------------- | ------------------------------------------------ | ------------------: |
| `sans-arabic/`, `sans-devanagari/`, `sans-hebrew/` | Eight weights                                    |                   8 |
| `sans-thai/`, `sans-thai-looped/`                  | Eight weights for each Thai design               |                   8 |
| `sans-jp/`, `sans-kr/`                             | Japanese and Korean, respectively                |                  16 |
| `sans-sc/`, `sans-tc/`                             | Simplified and Traditional Chinese, respectively |                  16 |
| `math/`                                            | Regular upright                                  |                   1 |

Japanese, Korean and both Chinese families each have eight weights in `hinted/` and eight in `unhinted/`.
The hinted files include instructions for aligning glyphs to the pixel grid.
