import { defineConfig } from 'eslint/config'
import kh4f from '@kh4f/eslint-config'
import klype from 'klype-eslint'

export default defineConfig([
	await kh4f({ react: true }),
	klype.configs.recommended,
])