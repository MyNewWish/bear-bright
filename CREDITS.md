# Asset and Code Credits

Bear Bright is a modified version of
[Circuit Craftsman](https://github.com/WhiteTowerAI/ohmygame-examples/tree/main/web-game/circuit-craftsman)
from WhiteTowerAI's ohmygame-examples, made with OhMyGame. Thanks to its authors.
The original and this derivative are distributed under the Apache License 2.0
(see `LICENSE`). Changes from the original include the rename to Bear Bright,
the bear character, seasonal and per-map backgrounds, 5000 generated levels in
five modes with map unlocking, and new logos. Bundled
third-party code and fonts retain the licenses listed below.

## Artwork and audio

The 63 runtime WebP images in `public/art/circuit-craftsman/` and the design
illustration in `assets/concept.webp` were created for the original game
workspace. The supplied artwork includes generated images and normalized
circuit tiles. The four `background-christmas-*` scenes are local ComfyUI
FLUX.2 Klein edits of the original region backgrounds, and the five `apprentice-*`
character poses (the bear handyman) are FLUX.2 Klein edits of the original
pose sheets, keyed out locally to transparent lossless WebP. The sixteen `background-map-*` scenes (maps 5–20) are local ComfyUI FLUX.2 Klein text-to-image generations of original genre-themed places. See the artwork manifest and README for file details.
The catalog cover in `../../covers/circuit-craftsman.webp` is the promotional
illustration supplied by the project owner as `output.webp`, resized to
1280 pixels wide and compressed as WebP. No external artwork packs or
recorded audio are included.

`src/audio.ts` synthesizes game sounds using the Web Audio API.

## Runtime dependencies

| Package | Source | License | Distributed notice |
| --- | --- | --- | --- |
| Phaser 3.90.0 | [phaserjs/phaser](https://github.com/phaserjs/phaser) | MIT | `dist/licenses/phaser.txt` |
| Lucide icons | [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | ISC (MIT-compatible) | `dist/licenses/lucide.txt` |
| logic-solver 2.0.1 | [meteor/logic-solver](https://github.com/meteor/logic-solver) | MIT | `dist/licenses/logic-solver.txt` |

Dependencies are installed from the versions in `package-lock.json`.
`vite.config.ts` copies their upstream license files into every production
build. No third-party code ports are vendored separately.

## Fonts

Font subsets are embedded in `src/fonts.css` and need no external font service.
The SIL Open Font License permits bundling fonts with Apache-licensed software;
the font files themselves remain under OFL 1.1.

| Font | Source and author | License | Included notice |
| --- | --- | --- | --- |
| Nunito | [The Nunito Project Authors](https://github.com/googlefonts/nunito) | SIL OFL 1.1 | `src/fonts/nunito-LICENSE.txt` |
| Noto Sans SC | [Google Noto CJK](https://github.com/notofonts/noto-cjk), Google Inc. | SIL OFL 1.1 | `src/fonts/noto-sans-sc-LICENSE.txt` |

The build also publishes these font notices as `dist/licenses/nunito.txt`
and `dist/licenses/noto-sans-sc.txt`.
