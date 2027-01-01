# Bear Bright

English | [简体中文](README.zh-CN.md)

> Developed with [OhMyGame](https://www.ohmygame.ai) and [Claude Code](https://claude.com/claude-code),
> based on [Circuit Craftsman](https://github.com/WhiteTowerAI/ohmygame-examples/tree/main/web-game/circuit-craftsman).
> A [MyNewWish.com](https://mynewwish.com) project.

**Play now: <https://bearbright.mynewwish.com/>**

A cozy circuit puzzle game. Rotate the wire tiles to connect the power source to every bulb
and help the bear handyman light up the town.

![Bear Bright gameplay](docs/screenshot.jpg)

## Features

- **5,000 levels**: 5 difficulty modes × 20 maps × 50 levels each.
- **5 difficulty modes**: Adventure (a mix that ramps up map by map), Easy, Medium, Hard
  and Hardest. Boards grow from 4×4 to 7×7, with more bulbs, longer routes and obstacles.
- **20 named maps**, each with its own background: Lamplight Street, Campus Lane, Old Station,
  Town Square, Candy Land, Pixel Castle, Mushroom Forest, Pirate Cove, Desert Oasis, Ice Kingdom,
  Coral Reef, Dino Valley, Neon City, Haunted Manor, Sky Islands, Bamboo Temple, Steam Works,
  Volcano Forge, Space Station and Rainbow Kingdom.
- **Map unlocking**: clear 45 of the 50 levels in a map to open the next one.
- **Handmade start**: the first 40 levels of Adventure are hand-designed; the rest are
  generated from fixed seeds, so every player gets the same puzzles.
- **Seasonal scenes**: Christmas, Halloween, winter, spring, summer and autumn decorations
  change with the date.
- **Stars and skins**: earn up to 3 stars per level (15,000 in total) and spend them on bulb
  skins in the Bulb Workshop.
- Undo, restart and a solver-powered hint. Mouse, touch and keyboard controls work on desktop
  and mobile layouts.
- English by default, with Chinese available in Settings, and a logo for each language.
- Progress saves locally. There are no accounts, ads, payments or tracking.

### Scoring

Finishing a level earns 1 star. Finishing within `ceil(1.5 × S)` moves earns 2 stars, and
within the reference move count `S` earns 3 stars. Using a hint caps the attempt at 2 stars.
Undo does not refund moves, and restart resets the attempt.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev     # local dev server
npm test        # regression tests
npm run build   # static site in dist/
```

The build is a static site with relative asset URLs, so it can be hosted from any folder.
Fonts are embedded and nothing loads from a CDN. If `ffmpeg` is installed, the tests also
decode the artwork for pixel checks; otherwise those checks are skipped.

## iPhone and iPad app

The `ios/` folder is a Capacitor project for iOS 16.4 and later. It needs a Mac with Xcode; CocoaPods is not used.

```sh
npm run ios:sync    # build the game and copy it into ios/
npm run ios:open    # open in Xcode, to run on a simulator or an iPhone
APPLE_TEAM_ID=XXXXXXXXXX BUILD_NUMBER=1 npm run ios:archive   # signed .ipa in release/ios/
```

`ios:archive` needs a paid Apple Developer account signed in to Xcode. Raise `BUILD_NUMBER` for every upload,
and upload the `.ipa` with Apple's Transporter app. The version is `MARKETING_VERSION` in the Xcode project.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/game/` | Levels and the seeded generator, circuit rules, sessions, saves and the hint solver |
| `src/board.ts` | Phaser board, input and animation |
| `src/main.ts`, `src/style.css`, `src/i18n.ts` | Responsive interface, dialogs, English and Chinese text |
| `src/season.ts` | Date-based seasonal decorations |
| `src/art-files.ts` | Runtime artwork list |
| `public/art/circuit-craftsman/` | Runtime artwork (WebP) |
| `canvas/` | OhMyGame design documents and boards |
| `tests/` | Regression tests |

See [AGENTS.md](AGENTS.md) for contributor and agent notes.

## Changes from Circuit Craftsman

- Renamed to Bear Bright (小熊点灯), with new English and Chinese wordmarks.
- New bear handyman character.
- Expanded from 40 levels to 5,000, adding 5 modes, 20 maps and map unlocking.
- Gave each of the 20 maps its own background, plus date-based seasonal scenes.
- Added an in-game credit under Settings.

## Credits and license

Bear Bright is a modified version of
[Circuit Craftsman](https://github.com/WhiteTowerAI/ohmygame-examples/tree/main/web-game/circuit-craftsman)
by WhiteTowerAI, made with OhMyGame. Thanks to its authors.

Copyright © MyNewWish.com. Licensed under the [Apache License 2.0](LICENSE).
See [CREDITS.md](CREDITS.md) for artwork notes and bundled third-party licenses
(Phaser, Lucide, logic-solver, Nunito and Noto Sans SC).
