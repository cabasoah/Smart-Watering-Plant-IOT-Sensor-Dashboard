import nodeConfig from '@repo/eslint-config/node'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    ignores: ['dist', 'node_modules'],
  },
  ...nodeConfig,
])
