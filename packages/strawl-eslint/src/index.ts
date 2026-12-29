import type { Plugin, ConfigObject } from '@eslint/core'

import { indent, noMultipleEmptyLines, quoteStyle, spacing } from './rules'

interface StrawlEslintPlugin extends Plugin {
	configs: { recommended: ConfigObject }
}

const plugin: Plugin = {
	meta: { name: 'strawl-eslint', version: '0.0.0' },
	rules: {
		indent,
		spacing,
		'quote-style': quoteStyle,
		'no-multiple-empty-lines': noMultipleEmptyLines,
	},
}

plugin.configs = { recommended: {
	plugins: { strawl: plugin },
	rules: {
		'strawl/indent': 'error',
		'strawl/spacing': 'error',
		'strawl/quote-style': ['error', 'single'],
		'strawl/no-multiple-empty-lines': 'error',
		'@typescript-eslint/no-meaningless-void-operator': 'off',
	},
} }

export default plugin as StrawlEslintPlugin