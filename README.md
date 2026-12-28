# 🪶 Klype

[![npm](https://img.shields.io/npm/v/klype?style=flat-square&label=npm&logo=npm&labelColor=FF2F0A&color=FBE0DA)](https://www.npmjs.com/package/klype)&nbsp;
[![downloads](https://img.shields.io/npm/dy/klype?style=flat-square&label=%F0%9F%93%A5%20downloads&labelColor=FF2F0A&color=FBE0DA)](https://www.npmjs.com/package/klype)&nbsp;
[![license](https://img.shields.io/github/license/kh4f/klype?style=flat-square&label=%F0%9F%9B%A1%EF%B8%8F%20license&labelColor=FF2F0A&color=FBE0DA)](https://github.com/kh4f/klype/blob/main/LICENSE)

![demo](https://raw.githubusercontent.com/kh4f/klype/refs/heads/assets/demo.avif)

## 👀 Overview

**Klype** /klaɪp/ is a lightweight **compile-time CSS-in-TS toolkit** that extracts `` void `css ...` `` blocks from `.ts(x)` files into native CSS.

- **Zero-runtime:** CSS extracted at build time — no runtime JS
- **Zero-import:** no extra imports required in source files
- **Zero-bloat:** the core is literally a [single line](https://github.com/kh4f/klype/blob/main/packages/klype/src/index.ts#L1) of code
- **Native CSS:** write plain, modern CSS
- **Framework-agnostic:** works with any TSX framework or vanilla TypeScript
- **Bundlers:** plugins for Vite and Next.js (Turbopack)
- **HMR:** edit CSS without component resets
- **[VS Code plugin](https://marketplace.visualstudio.com/items?itemName=kh4f.klype):** syntax highlighting, autocomplete, validation, hover docs
- **[ESLint plugin](https://www.npmjs.com/package/klype-eslint):** CSS formatting in Klype blocks

## ⚡ Quick Start

Scaffold a [demo project](templates) for Next.js/Vite/tsdown:

```bash
bun create klype
```

## ⚙️ Setup

```bash
bun a -d klype
```

```ts
// vite.config.ts
import type { UserConfig } from 'vite'
import klype from 'klype/vite'

export default defineConfig({
	plugins: [klype()],
})
```

```ts
// next.config.ts
import type { NextConfig } from 'next'
import { klypeTurboRule } from 'klype/next'

export default {
	turbopack: { rules: { ...klypeTurboRule } },
} satisfies NextConfig
```

## 🕹️ Usage

Write `` void `css ...` `` blocks in your `.ts(x)` files — they are extracted into native CSS at build time:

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

- Klype produces **global CSS**
- Klype blocks can be placed **anywhere in a module**