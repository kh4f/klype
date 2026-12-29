import { strawlTurboRule } from 'strawl/next'
import type { NextConfig } from 'next'

export default {
	turbopack: { rules: { ...strawlTurboRule } },
	agentRules: false,
	experimental: { agentUpgrade: false },
} satisfies NextConfig