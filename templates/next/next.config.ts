import { klypeTurboRule } from 'klype/next'
import type { NextConfig } from 'next'

export default {
	turbopack: { rules: { ...klypeTurboRule } },
	agentRules: false,
	experimental: { agentUpgrade: false },
} satisfies NextConfig