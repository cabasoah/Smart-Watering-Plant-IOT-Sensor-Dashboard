import reactConfig from '@repo/eslint-config/react'
import { defineConfig } from 'eslint/config'
import pluginBoundaries from 'eslint-plugin-boundaries'

const boundariesConfig = {
  plugins: { boundaries: pluginBoundaries },
  settings: {
    'boundaries/include': ['src/**/*.ts', 'src/**/*.tsx'],
    'boundaries/elements': [
      {
        type: 'feature',
        pattern: 'src/features/*/*',
        capture: ['category'],
      },
      {
        type: 'shared',
        pattern: 'src/shared/*',
      },
    ],
    'boundaries/dependency-nodes': ['import', 'dynamic-import'],
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true,
      },
    },
  },
  rules: {
    ...pluginBoundaries.configs.recommended.rules,
    'boundaries/element-types': [
      2, // 'error'
      {
        default: 'allow',
        rules: [
          {
            from: 'shared',
            disallow: 'feature',
            message: 'Shared files must not import features',
          },
          {
            from: 'feature',
            disallow: [['feature', { category: '!${category}' }]],
            message: 'Features must not import from different features',
          },
        ],
      },
    ],
  },
}

export default defineConfig([
  {
    ignores: ['dist', 'node_modules', 'routeTree.gen.ts'],
  },
  ...reactConfig,
  boundariesConfig,
])
