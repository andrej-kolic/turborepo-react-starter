import { configDefaults, defineConfig } from 'vitest/config';

// Tests named *.node.test.ts check web's own files from Node; every other test
// renders in jsdom.
const NODE_TESTS = '**/*.node.test.ts';

export default defineConfig({
  test: {
    globals: true,
    coverage: {
      provider: 'v8',
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'jsdom',
          environment: 'jsdom',
          setupFiles: ['./test/setup.ts'],
          exclude: [...configDefaults.exclude, NODE_TESTS],
        },
      },
      {
        extends: true,
        test: {
          name: 'node',
          environment: 'node',
          include: [NODE_TESTS],
        },
      },
    ],
  },
});
