# Changelog

## v1.0.0

### 🚨 BREAKING CHANGES
- **Plugin renamed**: the package is now `strawl-eslint`, and its rules use the `strawl/*` namespace. [🡥](https://github.com/kh4f/strawl/commit/767b30690e7445536b537bc5caaeebdd5f3c4028)

**<sub>2026-12-29&ensp;•&ensp;[Diff](https://github.com/kh4f/strawl/compare/voicss-eslint@0.3.2...strawl-eslint@1.0.0)</sub>**

## v0.3.2

### 📋 Docs
- **Clarified tagline**: the package description now mentions Voicss blocks. [🡥](https://github.com/kh4f/voicss/commit/0575a10)
- **Added README badges**: npm release, npm downloads, and license badges. [🡥](https://github.com/kh4f/voicss/commit/f9928ce)

**<sub>2026-10-18&ensp;•&ensp;[Diff](https://github.com/kh4f/voicss/compare/voicss-eslint@0.3.1...voicss-eslint@0.3.2)</sub>**

## v0.3.1

### 📦 Distribution
- **Published as `voicss-eslint`**: the package has been renamed from `@voicss/eslint` and moved into the monorepo. [🡥](https://github.com/voicss/voicss/compare/voicss-eslint@0.3.0...voicss-eslint@0.3.1)

**<sub>2026-09-07&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/compare/voicss-eslint@0.3.0...voicss-eslint@0.3.1)</sub>**

## v0.3.0

### ✨ Features
- **New `spacing` rule**: added a fixable rule to catch repeated spaces and stray spaces before semicolons. [🡥](https://github.com/voicss/voicss-eslint/commit/4eacb25)
- **New `no-multiple-empty-lines` rule**: added a fixable rule to prevent repeated blank lines. [🡥](https://github.com/voicss/voicss-eslint/commit/9550d28)

### 🩹 Fixes
- **Improved multiline indentation**: wrapped declaration values such as `transition:` now use a hanging indent one level deeper than the property line. [🡥](https://github.com/voicss/voicss-eslint/commit/df177f7)

**<sub>2026-04-20&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/compare/voicss-eslint@0.2.0...voicss-eslint@0.3.0)</sub>**

## v0.2.0

### ✨ Features
- **New `quote-style` rule**: added the rule to enforce and auto-fix `'single'` and `"double"` string quotes inside Voicss CSS template literals. [🡥](https://github.com/voicss/voicss-eslint/commit/ec1cf81)

### 🩹 Fixes
- **Improved `indent` rule**:
  - Ignored strings and comments when calculating brace levels to prevent incorrect formatting. [🡥](https://github.com/voicss/voicss-eslint/commit/c4f0f34)
  - Skipped strict block-level indentation inside method calls (parentheses) to avoid false positives. [🡥](https://github.com/voicss/voicss-eslint/commit/900dac1)
  - The closing backtick now correctly aligns with the outer `void` expression rather than the inner CSS block when placed on its own line. [🡥](https://github.com/voicss/voicss-eslint/commit/a0dc898)

**<sub>2026-04-19&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/compare/voicss-eslint@0.1.0...voicss-eslint@0.2.0)</sub>**

## v0.1.0

### 🚨 BREAKING CHANGES
- The `Rawstyle ESLint` plugin has been unpublished and replaced by `Voicss ESLint` with a new implementation and release line. [🡥](https://github.com/voicss/voicss-eslint/commit/a9a54e8)

### ✨ Features
- **Voicss ESLint plugin**: introduced the first Voicss-focused ESLint plugin with a new implementation aligned with the current CSS-in-TS architecture. [🡥](https://github.com/voicss/voicss-eslint/commit/a9a54e8)

**<sub>2026-04-18&ensp;•&ensp;[Diff](https://github.com/voicss/voicss/commits/voicss-eslint@0.1.0)</sub>**
