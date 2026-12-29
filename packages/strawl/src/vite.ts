import MagicString from 'magic-string'
import type { Plugin } from 'vite'

import { extractCss } from '.'

const CSS_EXTRACTABLE_FILES = /\.(ts|tsx)$/
const CSS_BLOCK = /void `css\s(.*?)`/gs
const VIRTUAL_PREFIX = 'virtual:strawl/'
const RESOLVED_PREFIX = `\0${VIRTUAL_PREFIX}`
const files = new Map<string, { css: string, script: string }>()

export default (): Plugin => ({
	name: 'strawl-vite',
	enforce: 'pre',

	resolveId(id) {
		if (id.startsWith(VIRTUAL_PREFIX))
			return RESOLVED_PREFIX + normalizePath(id.slice(VIRTUAL_PREFIX.length))
	},
	load(id) {
		if (id.startsWith(RESOLVED_PREFIX)) {
			const cssId = normalizePath(id.slice(RESOLVED_PREFIX.length))
			return files.get(cssId)?.css
		}
	},
	transform(code, id) {
		if (!CSS_EXTRACTABLE_FILES.test(id)) return
		const css = extractCss(code)
		if (!css) return
		const cssId = normalizePath(id) + '.css'
		files.set(cssId, { css, script: stripCss(code) })
		const s = new MagicString(code)
		s.prepend(`import '${VIRTUAL_PREFIX}${cssId}';`)
		return { code: s.toString(), map: s.generateMap({ hires: true }) }
	},
	async handleHotUpdate({ file, server, modules, read }) {
		if (!CSS_EXTRACTABLE_FILES.test(file)) return
		const sourceCode = await read()
		const css = extractCss(sourceCode)
		if (!css) return
		const cssId = normalizePath(file) + '.css'
		const cssModule = server.moduleGraph.getModuleById(RESOLVED_PREFIX + cssId)
		const script = stripCss(sourceCode)
		const prevEntry = files.get(cssId)
		files.set(cssId, { css, script })
		if (!cssModule) return
		if (prevEntry?.script === script) return [cssModule]
		return [...modules, cssModule]
	},
})

const stripCss = (code: string) => code.replace(CSS_BLOCK, '')

const normalizePath = (p: string) => p.replace(/\\/g, '/')