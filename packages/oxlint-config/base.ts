import { createRequire } from 'node:module';
import { defineConfig } from 'oxlint';

const require = createRequire(import.meta.url);

/** Shared oxlint config for TypeScript packages without React. */
export default defineConfig({
  plugins: ['typescript', 'unicorn', 'oxc', 'import'],
  // Absolute paths: the editor LSP resolves plugins from the workspace
  // folder, not from this package.
  jsPlugins: [
    require.resolve('eslint-plugin-turbo'),
    require.resolve('@stylistic/eslint-plugin'),
  ],
  categories: {
    correctness: 'error',
    suspicious: 'warn',
  },
  ignorePatterns: ['turbo/'],
  rules: {
    // Type-safety rules oxlint files under "pedantic".
    'typescript/no-unsafe-argument': 'error',
    'typescript/no-unsafe-assignment': 'error',
    'typescript/no-unsafe-call': 'error',
    'typescript/no-unsafe-member-access': 'error',
    'typescript/no-unsafe-return': 'error',
    'typescript/no-misused-promises': 'error',
    'typescript/switch-exhaustiveness-check': 'error',
    'typescript/no-deprecated': 'error',
    'typescript/only-throw-error': 'error',
    'typescript/restrict-template-expressions': [
      'error',
      { allowNumber: true },
    ],
    'typescript/consistent-type-definitions': ['warn', 'type'],
    'no-unused-vars': [
      'warn',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],
    'no-console': 'warn',
    'import/no-cycle': 'error',
    'import/no-unassigned-import': 'off',
    // Comment lines wrap at 80, like code. oxlint has no line-length rule:
    // https://github.com/oxc-project/oxc/issues/479
    // docs/template/decisions/T0024-comment-lines-wrap-at-80.md
    '@stylistic/max-len': [
      'error',
      {
        code: 1000,
        comments: 80,
        ignoreUrls: true,
        ignorePattern: String.raw`^\s*(//|/\*|\{/\*)\s*oxlint-(disable|enable)`,
      },
    ],
    // MODE and PROD are bundler constants, not shell variables, so they stay
    // out of turbo.json globalEnv.
    'turbo/no-undeclared-env-vars': ['warn', { allowList: ['^(MODE|PROD)$'] }],
  },
  overrides: [
    {
      files: ['**/*.{test,spec}.{ts,tsx}'],
      plugins: ['vitest'],
    },
    {
      // Global type files extend existing interfaces (ImportMetaEnv,
      // ViteTypeOptions); only an interface can do that.
      files: ['**/*.d.ts'],
      rules: { 'typescript/consistent-type-definitions': 'off' },
    },
  ],
});
