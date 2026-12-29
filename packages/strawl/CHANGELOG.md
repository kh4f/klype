# Changelog

## v1.0.0

### 🚨 BREAKING CHANGES
- **Renamed Voicss to Strawl**: the package is now `strawl`; use `strawl/vite`, `strawl/next`, and `strawlTurboRule` in project configs. [🡥](https://github.com/kh4f/strawl/commit/767b30690e7445536b537bc5caaeebdd5f3c4028)

### 🩹 Fixes
- **HMR for entry-file**: editing a Strawl CSS block in a Vite entry file now updates the extracted CSS without a full page reload. [🡥](https://github.com/kh4f/strawl/commit/b6b714fd7b124818462a70f5fcf3657d501751ba)

**<sub>2026-12-29&ensp;•&ensp;[Diff](https://github.com/kh4f/strawl/compare/voicss@0.2.1...strawl@1.0.0)</sub>**

## v0.2.1

### 📋 Docs
- **Refined overview**: updated the introduction and feature list wording. [🡥](https://github.com/kh4f/voicss/commit/88f6e1e)
- **Refreshed npm badges**: updated the release, downloads, and license badges to the new color scheme. [🡥](https://github.com/kh4f/voicss/commit/88f6e1e)
- **Fixed overview formatting**: removed the italics from the pronunciation. [🡥](https://github.com/kh4f/voicss/commit/ef80279)
- **Fixed usage example**: moved the closing backtick to its own line. [🡥](https://github.com/kh4f/voicss/commit/a30e645)

**<sub>2026-10-18&ensp;•&ensp;[Diff](https://github.com/kh4f/voicss/compare/voicss@0.2.0...voicss@0.2.1)</sub>**

## v0.2.0

### 🚨 BREAKING CHANGES
- **Consolidated package structure**: separate `@voicss/vite` and `@voicss/next` packages are no longer published. Import plugins via `voicss/vite` or `voicss/next` instead. [🡥](https://github.com/voicss/voicss/commit/6904e59)

### ✨ Features
- **Bundled Vite and Next.js plugins**: the `@voicss/vite` and `@voicss/next` plugins are now included directly in the `voicss` package as subpath exports. [🡥](https://github.com/voicss/voicss/commit/6904e59)

**<sub>2026-09-07&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/compare/voicss@0.1.3...voicss@0.2.0)</sub>**

## v0.1.3

### 📋 Docs
- **Fixed license badge**: the license badge now correctly links to the `main` branch instead of `master`. [🡥](https://github.com/voicss/voicss/commit/3d1d47b)

**<sub>2026-06-12&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/compare/voicss@0.1.2...voicss@0.1.3)</sub>**

## v0.1.2

### 📋 Docs
- **Updated install instructions**: the README now reflects that users only need to install a bundler plugin (`@voicss/vite` or `@voicss/next`) instead of `voicss` plus a plugin. [🡥](https://github.com/voicss/voicss/commit/29f2e31)

**<sub>2026-06-09&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/compare/voicss@0.1.1...voicss@0.1.2)</sub>**

## v0.1.1

### 📋 Docs
- **Theme-aware logo**: updated the README to display appropriate light or dark logo variants based on the active theme. [🡥](https://github.com/voicss/voicss/commit/f62dfba)

**<sub>2026-05-04&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/compare/voicss@0.1.0...voicss@0.1.1)</sub>**

## v0.1.0

### 🚨 BREAKING CHANGES
- **Rawstyle discontinued**: the legacy Rawstyle packages have been removed and replaced with Voicss equivalents as part of the project reboot around a new CSS-in-TS architecture. [🡥](https://github.com/voicss/voicss/commit/452fd50)

### ✨ Features
- **Initial CSS extraction API**: implemented the core parser to extract CSS content from `` void `css ...` `` template literals across `.ts(x)` files. [🡥](https://github.com/voicss/voicss/commit/dc743d4)

### 📋 Docs
- **Voicss documentation**: rewrote the main documentation to reflect the renamed Voicss project and its new CSS-in-TS workflow. [🡥](https://github.com/voicss/voicss/commit/4b2d209)

**<sub>2026-04-17&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/commits/voicss@0.1.0)</sub>**