# Changelog

## v1.0.0

### 🚨 BREAKING CHANGES
- **Renamed `create-voicss` to `create-strawl`**: run `bun create strawl` to scaffold a project; generated templates now use Strawl package names. [🡥](https://github.com/kh4f/strawl/commit/767b30690e7445536b537bc5caaeebdd5f3c4028)

**<sub>2026-12-29&ensp;•&ensp;[Diff](https://github.com/kh4f/strawl/compare/create-voicss@0.1.5...create-strawl@1.0.0)</sub>**

## v0.1.5

### 🩹 Fixes
- **Valid `package.json` after scaffolding**: resolving `workspace:*` dependencies no longer leaves a trailing comma after the last entry or a doubled comma after mid-list ones, so freshly generated projects now install without JSON parse errors. [🡥](https://github.com/kh4f/voicss/commit/ee08666766fb497cd15740bf0cbfca092033f216)

**<sub>2026-11-02&ensp;•&ensp;[Diff](https://github.com/kh4f/voicss/compare/create-voicss@0.1.4...create-voicss@0.1.5)</sub>**

## v0.1.4

### 📦 Distribution
- **Updated homepage link**: the npm homepage now points to the `create-voicss` package folder in the monorepo. [🡥](https://github.com/kh4f/voicss/commit/a296cfa)
- **Switched templates to `bun check`**: generated projects now type check with `bun check`, which requires Bun 1.4.3 or newer. [🡥](https://github.com/kh4f/voicss/commit/6b59146)

**<sub>2026-10-18&ensp;•&ensp;[Diff](https://github.com/kh4f/voicss/compare/create-voicss@0.1.3...create-voicss@0.1.4)</sub>**

## v0.1.3

### 📦 Distribution
- **Published via CI**: automated release with staged publishing and OIDC authentication. [🡥](https://github.com/voicss/voicss/compare/create-voicss@0.1.2...create-voicss@0.1.3)

**<sub>2026-09-07&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/compare/create-voicss@0.1.2...create-voicss@0.1.3)</sub>**

## v0.1.2

### 📦 Distribution
- **Package restored on npm**: `create-voicss` is available again under its original name. [🡥](https://github.com/voicss/voicss/compare/create-voicss@0.1.1...create-voicss@0.1.2)

**<sub>2026-09-07&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/compare/create-voicss@0.1.1...create-voicss@0.1.2)</sub>**

## v0.1.1

### 🩹 Fixes
- **Corrected template path**: template downloads now correctly point to the `templates` directory instead of the removed `examples` folder. [🡥](https://github.com/voicss/voicss/commit/5156217)

**<sub>2026-04-16&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/compare/create-voicss@0.1.0...create-voicss@0.1.1)</sub>**

## v0.1.0

### ✨ Features
- **Project scaffolding CLI**: added an interactive tool to quickly generate new Voicss projects with Next.js, Vite, and tsdown templates. [🡥](https://github.com/voicss/voicss/commit/38cbd37)

**<sub>2026-04-16&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/commits/create-voicss@0.1.0)</sub>**