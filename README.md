<div align="center">
	<picture>
		<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kh4f/klype/refs/heads/assets/logo-dark.png">
		<img alt="logo" src="https://raw.githubusercontent.com/kh4f/klype/refs/heads/assets/logo-light.png">
	</picture>
	<br>
	<b>🪶 Lightest Compile-Time CSS-in-TS</b>
	<br><br>
	<p>
		<a href="https://www.npmjs.com/package/klype"><img alt="release" src="https://img.shields.io/npm/v/klype?style=flat-square&labelColor=FF2F0A&color=FBE0DA&label=npm&logo=npm"></a>&nbsp;
		<a href="https://www.npmjs.com/package/klype"><img alt="downloads" src="https://img.shields.io/npm/dy/klype?style=flat-square&labelColor=FF2F0A&color=FBE0DA&label=%F0%9F%93%A5%20downloads"></a>&nbsp;
		<a href="https://github.com/kh4f/klype/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/github/license/kh4f/klype?style=flat-square&labelColor=FF2F0A&color=FBE0DA&label=%F0%9F%9B%A1%EF%B8%8F%20license"></a>
	</p>
	<b>
		<a href="#-overview">Overview</a>&nbsp; •&nbsp;
		<a href="#-quick-start">Quick Start</a>&nbsp; •&nbsp;
		<a href="#%EF%B8%8F-setup">Setup</a>&nbsp; •&nbsp;
		<a href="#%EF%B8%8F-usage">Usage</a>
	</b>
	<br><br>
	<img alt="demo" src="https://raw.githubusercontent.com/kh4f/klype/refs/heads/assets/demo.png">
</div>

## 👀 Overview

**Klype** /klaɪp/ is a lightweight compile-time CSS-in-TS toolkit for React that extracts `` void `css ...` `` blocks from `.ts(x)` files into native CSS.

- **Zero-runtime:** styles are extracted at build time, no JS in production
- **Native CSS:** write standard CSS with all modern features
- **Modern bundlers:** first-class support for Next.js and Vite
- **HMR:** instant style updates during development
- **[VS Code extension](https://marketplace.visualstudio.com/items?itemName=kh4f.klype):** syntax highlighting, autocomplete, validation...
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