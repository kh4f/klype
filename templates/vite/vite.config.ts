import { resolve } from 'node:path'

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import klype from 'klype/vite'

export default defineConfig({
	resolve: { alias: {	'@': resolve('src') } },
	plugins: [react(), klype()],
})