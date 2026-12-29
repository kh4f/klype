# 🧹 Strawl × ESLint

[![npm](https://img.shields.io/npm/v/strawl-eslint?style=flat-square&label=npm&logo=npm&labelColor=FF2F0A&color=FFE1DB)](https://www.npmjs.com/package/strawl-eslint)&nbsp;
[![downloads](https://img.shields.io/npm/dy/strawl-eslint?style=flat-square&label=%F0%9F%93%A5%20downloads&labelColor=FF2F0A&color=FFE1DB)](https://www.npmjs.com/package/strawl-eslint)&nbsp;
[![license](https://img.shields.io/github/license/kh4f/strawl?style=flat-square&label=%F0%9F%9B%A1%EF%B8%8F%20license&labelColor=FF2F0A&color=FFE1DB)](https://github.com/kh4f/strawl/blob/main/LICENSE)

```bash
bun a -d strawl-eslint
```

```ts
// eslint.config.ts
import strawl from 'strawl-eslint'

export default defineConfig([
	{
		name: 'Strawl',
		files: ['**/*.tsx'],
		extends: [strawl.configs.recommended], // enables all rules
		// plugins: { strawl }, // not necessary when using the recommended config
		rules: { 'strawl/indent': 'off' }, // can override rules here
	},
	// or just
	strawl.configs.recommended,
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