import type { Plugin, ConfigObject } from '@eslint/core'

import { indent, noMultipleEmptyLines, quoteStyle, spacing } from './rules'

interface KlypeEslintPlugin extends Plugin {
	configs: { recommended: ConfigObject }
}

const plugin: Plugin = {
	meta: { name: 'klype-eslint', version: '0.0.0' },
	rules: {
		indent,
		spacing,
		'quote-style': quoteStyle,
		'no-multiple-empty-lines': noMultipleEmptyLines,
	},
}

plugin.configs = { recommended: {
	plugins: { klype: plugin },
	rules: {
		'klype/indent': 'error',
		'klype/spacing': 'error',
		'klype/quote-style': ['error', 'single'],
		'klype/no-multiple-empty-lines': 'error',
		'@typescript-eslint/no-meaningless-void-operator': 'off',
	},
} }

export default plugin as KlypeEslintPlugin