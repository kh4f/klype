# 🧹 Klype × ESLint

<a href="https://www.npmjs.com/package/klype-eslint"><img alt="release" src="https://img.shields.io/npm/v/klype-eslint?style=flat-square&labelColor=EB2700&color=FFDDD6&label=npm&logo=npm"></a>&nbsp;
<a href="https://www.npmjs.com/package/klype-eslint"><img alt="downloads" src="https://img.shields.io/npm/dy/klype-eslint?style=flat-square&labelColor=EB2700&color=FFDDD6&label=%F0%9F%93%A5%20downloads"></a>&nbsp;
<a href="https://github.com/kh4f/klype/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/github/license/kh4f/klype?style=flat-square&labelColor=EB2700&color=FFDDD6&label=%F0%9F%9B%A1%EF%B8%8F%20license"></a>

**CSS Formatting for Klype Blocks**

## ⚙️ Setup

```bash
bun a -d klype-eslint
```

```ts
// eslint.config.ts
import klype from 'klype-eslint'

export default defineConfig([
	{
		name: 'Klype',
		files: ['**/*.tsx'],
		extends: [klype.configs.recommended], // enables all rules
		// plugins: { klype }, // not necessary when using the recommended config
		rules: { 'klype/indent': 'off' }, // can override rules here
	},
	// or just
	klype.configs.recommended,
])
```

## 🧩 Rules

💼 – included in the `recommended` config  
🔧 – auto-fixable

| Name | Description | 💼 | 🔧 |
|-|-|-|-|
| `indent` | Enforce consistent indentation | ✔️ | ✔️ |
| `quote-style` | Enforce consistent string quotes | ✔️ | ✔️ |
| `no-multiple-empty-lines` | Disallow multiple empty lines | ✔️ | ✔️ |
| `spacing` | Disallow extra spaces | ✔️ | ✔️ |