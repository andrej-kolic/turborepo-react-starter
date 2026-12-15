import { globSync } from 'node:fs';
import type { SizeLimitConfig } from 'size-limit';

const SENTRY_FILES = 'dist/assets/sentry-*.js';

/**
 * Size limits for a bundler app's production build, shared by all bundler apps.
 * Paths are relative to the app folder; every app writes its build to `dist/`.
 * Sizes are Brotli-compressed, as served to users.
 * Measure a build with an API address, as production ships it: with
 * APP_REACT_API_URL="mock", MSW's code counts as the app's.
 */
const sizeLimitConfig = [
  {
    name: 'JavaScript',
    path: ['dist/assets/*.js', `!${SENTRY_FILES}`],
    limit: '180 kB',
  },
  {
    name: 'CSS',
    path: 'dist/assets/*.css',
    limit: '8.4 kB',
  },
  {
    name: 'Everything downloaded',
    path: [
      'dist/**/*',
      '!dist/**/*.map',
      '!dist/readme.txt', // demo: the showcase feature
      // Every build copies MSW's service worker from public/, but only a
      // page with the mocked API downloads it.
      '!dist/mockServiceWorker.js',
      // Every build has one Roboto file per alphabet, but a browser downloads
      // only those a page's text uses: for English, just the Latin one.
      '!dist/assets/roboto-{cyrillic,greek,latin-ext,math,symbols,vietnamese}*.woff2',
      `!${SENTRY_FILES}`,
    ],
    limit: '370 kB',
  },
  // Only builds with APP_REACT_SENTRY_DSN have the file; size-limit fails a
  // check that finds none.
  // A features build always has a DSN (docs/template/build-profiles.md), so
  // there a missing file fails the check.
  ...(process.env.BUILD_PROFILE === 'features' ||
  globSync(SENTRY_FILES).length > 0
    ? [{ name: 'Sentry', path: SENTRY_FILES, limit: '57 kB' }]
    : []),
] satisfies SizeLimitConfig;

export default sizeLimitConfig;
