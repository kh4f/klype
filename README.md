# 🪶 Strawl

[![npm](https://img.shields.io/npm/v/strawl?style=flat-square&label=npm&logo=npm&labelColor=FF2F0A&color=FFE1DB)](https://www.npmjs.com/package/strawl)&nbsp;
[![downloads](https://img.shields.io/npm/dy/strawl?style=flat-square&label=%F0%9F%93%A5%20downloads&labelColor=FF2F0A&color=FFE1DB)](https://www.npmjs.com/package/strawl)&nbsp;
[![license](https://img.shields.io/github/license/kh4f/strawl?style=flat-square&label=%F0%9F%9B%A1%EF%B8%8F%20license&labelColor=FF2F0A&color=FFE1DB)](https://github.com/kh4f/strawl/blob/main/LICENSE)

![demo](https://raw.githubusercontent.com/kh4f/strawl/refs/heads/assets/demo.avif)

## 👀 Overview

**Strawl** /strɔːl/ is a lightweight **compile-time CSS-in-TS toolkit** that extracts `` void `css ...` `` blocks from `.ts(x)` files into native CSS.

- **Zero-runtime:** CSS extracted at build time — no runtime JS
- **Zero-import:** no extra imports required in source files
- **Zero-bloat:** the core is literally a [single line](https://github.com/kh4f/strawl/blob/main/packages/strawl/src/index.ts) of code
- **Native CSS:** write plain, modern CSS
- **Framework-agnostic:** works with any TSX framework or vanilla TypeScript
- **Bundlers:** plugins for Vite and Next.js (Turbopack)
- **HMR:** edit CSS without component resets
- **[VS Code plugin](https://marketplace.visualstudio.com/items?itemName=kh4f.strawl):** syntax highlighting, autocomplete, validation, hover docs
- **[ESLint plugin](https://www.npmjs.com/package/strawl-eslint):** CSS formatting in Strawl blocks

## ⚡ Quick Start

Scaffold a [demo project](templates) for Next.js/Vite/tsdown:

```bash
bun create strawl
```

## ⚙️ Setup

```bash
bun a -d strawl
```

```ts
// vite.config.ts
import type { UserConfig } from 'vite'
import strawl from 'strawl/vite'

export default defineConfig({
	plugins: [strawl()],
})
```

```ts
// next.config.ts
import type { NextConfig } from 'next'
import { strawlTurboRule } from 'strawl/next'

export default {
	turbopack: { rules: { ...strawlTurboRule } },
} satisfies NextConfig
```

## 🕹️ Usage

Write CSS in `` void `css ...` `` blocks in your `.ts(x)` files:

```tsx
export default function App() {
	return <h1 className='title'>Hello</h1>
}

void `css
.title {
	color: red;
	font-size: 2rem;
}
`
```

- Strawl produces **global CSS**
- Strawl blocks can be placed **anywhere in a module**