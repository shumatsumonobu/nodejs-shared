# Changelog

## [3.0.0] - 2026/12/22

### Breaking Changes

- **Node.js 26+**: Node.js 26 or later is now required (`engines.node` is `>=26`).

### Changed

- Updated `sharp` to v0.35, `image-size` to v2, `glob` to v15, `mime-types` to v3, and other dependencies to latest versions. No production dependency has a known vulnerability (`npm audit --omit=dev`).
- `ImageUtils.getImageDimensions()` reads the file into a buffer before measuring it, because `image-size` v2 no longer accepts a file path. The return value is unchanged.
- Build: TypeScript is now pinned to v6 as a dev dependency (`rollup-plugin-typescript2` does not support TypeScript 7), `tsconfig.json` uses `moduleResolution: "bundler"` without `baseUrl`, and `rollup.config.js` imports JSON with `with` instead of `assert`.

## [2.0.1] - 2026/3/8

### Changed

- Full API reference integrated into README — all 70 methods with options, defaults, and code examples. Replaces the previous typedoc-generated docs.
- Updated `glob` to v11, `image-size` to v1.2, `jest` to v30, `rimraf` to v6, and other dependencies to latest versions.

### Removed

- `typedoc` and `typedoc-theme-hierarchy` dependencies — API reference is now in the README.
- `reflect-metadata` — unused dependency.
- `demo/` directory — no longer needed.

## [2.0.0] - 2024/10/16

### Breaking Changes

- **ESM-first**: Added `"type": "module"` to package.json. CJS still supported via `require()`.
- **Class renames**: `File` → `FileUtils`, `Media` → `MediaUtils`.
- **New modules**: `ImageUtils` (image manipulation) and `ProcessUtils` (Unix user/group lookup) added as separate classes.
- **Image methods moved**: All image manipulation methods moved from `MediaUtils` to `ImageUtils`.

### Migration Guide

| Before (1.x) | After (2.x) |
|---|---|
| `File.chmod()` | `FileUtils.changePermission()` |
| `File.existsFile()` | `FileUtils.exists()` |
| `File.find()` | `FileUtils.glob()` |
| `File.getStat()` | Removed — use `fs.statSync()` directly |
| `File.makeDirectory(path, permission)` | `FileUtils.makeDirectory(path, {mode, owner})` |
| `File.makeTmpDirectory()` | `FileUtils.makeTmpDirectory(options?)` |
| `File.write(path, content, opts, perm)` | `FileUtils.write(path, content, {mode, owner})` |
| `Media.crop()` | `ImageUtils.cropImage()` |
| `Media.resize()` | `ImageUtils.resizeImage()` |
| `Media.mergeImages()` | `ImageUtils.mergeImages()` |
| `Media.convertImageFormat()` | `ImageUtils.convertImageFormat()` |
| `Media.extractFirstFrameOfGif()` | `ImageUtils.extractFirstGifFrame()` |
| `Media.getNumberOfGifFrames()` | `ImageUtils.getGifFrameCount()` |
| `Media.getDimensions()` | `ImageUtils.getImageDimensions()` |
| `Media.statDataUrl()` | `MediaUtils.parseDataUrl()` (now includes `bytesize`) |
| `Media.writeDataUrlToFile()` | `MediaUtils.writeImage()` (now accepts Buffer and SVG strings too) |
| `Media.base64ByteSize()` | Removed — use `parseDataUrl().bytesize` |
| `Media.dataUrlToBase64()` | Removed — use `parseDataUrl().base64` |
| `Media.getMimeTypeFromDataUrl()` | Removed — use `parseDataUrl().mimeType` |
| `Media.getExtensionFromDataUrl()` | Removed — use `parseDataUrl().extension` |

### Added

- `FileUtils.changeOwner()` — set file/directory owner and group.
- `ProcessUtils.getUid()` / `ProcessUtils.getGid()` — look up Unix UID/GID by name.
- `makeDirectory`, `makeTmpDirectory`, `write`, `writeImage` now accept `owner` option for setting file ownership on creation.

## [1.0.30] - 2024/6/27

### Changed

- Updated `glob` to v10.

## [1.0.29] - 2024/4/30

### Added

- Temp file methods (`getTmpDirectory`, `getTmpPath`, `makeTmpDirectory`) now respect the `TMPDIR` environment variable.

## [1.0.28] - 2024/4/5

### Changed

- `image-size` and `sharp` are now lazy-loaded — importing the package no longer pulls in heavy native dependencies until you actually use image methods.

## [1.0.27] - 2024/4/4

### Changed

- Updated `sharp` from 0.31.2 to 0.33.3.

## [1.0.26] - 2023/11/15

### Changed

- `resize()` no longer creates a temporary file during processing.

## [1.0.25] - 2023/9/2

### Added

- **30 validator functions** — `isEmail`, `isURL`, `isIP`, `isDate`, `isInt`, `isFloat`, `isJSON`, `isUUID`, and more. Full list in the [README](README.md#validators).

## [1.0.24] - 2023/9/1

### Changed

- Updated TypeScript to 5.2 and Rollup plugins.

## [1.0.23] - 2023/6/8

### Added

- PDF support for data URL parsing and writing.

## [1.0.22] - 2023/4/5

### Added

- `margin` and `background` options for `convertImageFormat()` — add a colored border around converted images.

## [1.0.21] - 2023/4/4

### Added

- BMP conversion support for `convertImageFormat()` — `bmpVersion` and `trueColor` options.

### Fixed

- Removed leftover debug logs.

## [1.0.20] - 2023/3/24

### Fixed

- `convertImageFormat()` no longer fails when loading the output as a data URL.

## [1.0.19] - 2023/3/24

### Changed

- BMP output now defaults to BMP V3 format (previously V1).

## [1.0.16] - 2023/3/16

### Added

- `convertImageFormat()` — convert images between JPEG, PNG, BMP, and other formats via ImageMagick.

### Fixed

- Fixed double-dot extension in temp files created during GIF processing.

## [1.0.15] - 2023/3/1

### Added

- `isPath()` — check if a string is a valid file system path.
- GIF methods (`extractFirstFrameOfGif`, `getNumberOfGifFrames`) now accept data URLs as input, not just file paths.

## [1.0.13] - 2023/3/1

### Added

- `extractFirstFrameOfGif()` — extract and save the first frame of an animated GIF.
- `getNumberOfGifFrames()` — get the frame count of a GIF.
- `copyDirectory()` — recursively copy directories.
- `isDirectory()` — check if a path is a directory.

## [1.0.11] - 2022/12/15

### Added

- `mergeImages()` — merge multiple images vertically or horizontally with alignment, spacing, and margin options.

## [1.0.8] - 2022/10/17

### Fixed

- SVG files are now correctly read as data URL strings.

## [1.0.7] - 2022/10/11

### Fixed

- Fixed writing base64-encoded SVG data URLs to files.

## [1.0.5] - 2022/10/11

### Fixed

- `writeDataUrlToFile()` now correctly handles SVG data URLs.

## [1.0.4] - 2022/10/11

### Added

- `writeDataUrlToFile()` now auto-detects the file extension from the data URL when omitted.
- `getMimeTypeFromDataUrl()` and `getExtensionFromDataUrl()` added.

## [1.0.3] - 2022/8/3

### Added

- Byte size calculation from data URL and base64 strings.

### Changed

- Method renames for clarity: `writeBase64Image` → `writeDataUrlToFile`, `isBase64` → `isDataUrl`, `convertBase64ToBlob` → `dataUrlToBase64`, `statBase64` → `statDataUrl`, `File.readAsBase64` → `File.readAsDataUrl`.

## [1.0.2] - 2021/10/12

### Changed

- Updated `sharp` from 0.25.4 to 0.29.1. Pre-built libvips binaries are now statically linked — **Python is no longer required** to install this package.

## [1.0.1] - 2020/9/25

### Added

- `deleteDirectory()` — recursively delete a directory and its contents.

## [1.0.0] - 2020/7/13

### Added

- Initial release.

[1.0.1]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.0...v1.0.1
[1.0.2]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.1...v1.0.2
[1.0.3]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.2...v1.0.3
[1.0.4]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.3...v1.0.4
[1.0.5]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.4...v1.0.5
[1.0.7]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.6...v1.0.7
[1.0.8]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.7...v1.0.8
[1.0.11]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.10...v1.0.11
[1.0.13]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.12...v1.0.13
[1.0.15]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.14...v1.0.15
[1.0.16]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.15...v1.0.16
[1.0.19]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.18...v1.0.19
[1.0.20]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.19...v1.0.20
[1.0.21]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.20...v1.0.21
[1.0.22]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.21...v1.0.22
[1.0.23]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.22...v1.0.23
[1.0.24]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.23...v1.0.24
[1.0.25]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.24...v1.0.25
[1.0.26]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.25...v1.0.26
[1.0.27]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.26...v1.0.27
[1.0.28]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.27...v1.0.28
[1.0.29]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.28...v1.0.29
[1.0.30]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.29...v1.0.30
[2.0.0]: https://github.com/shumatsumonobu/nodejs-shared/compare/v1.0.30...v2.0.0
[2.0.1]: https://github.com/shumatsumonobu/nodejs-shared/compare/v2.0.0...v2.0.1
