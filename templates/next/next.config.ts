import { klypeTurboRule } from 'klype/next'
import type { NextConfig } from 'next'

export default {
	turbopack: { rules: { ...klypeTurboRule } },
} satisfies NextConfig