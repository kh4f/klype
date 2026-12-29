import { defineConfig } from 'eslint/config'
import kh4f from '@kh4f/eslint-config'
import strawl from 'strawl-eslint'

export default defineConfig([
	await kh4f({ react: true }),
	strawl.configs.recommended,
])