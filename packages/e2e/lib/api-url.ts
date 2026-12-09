/**
 * This file says which API the tested app uses: a URL, or `mock` for the fake
 * API built into the app.
 */

import { join } from 'node:path';
import { readEnvFiles } from '@repo/dev-tools/config/environment';
import { packageDir } from '@repo/dev-tools/config/package-dir';
import { envDir } from '@repo/web/tooling';
import { PROFILE } from './build-profile';

const values = readEnvFiles({
  envDir: join(packageDir('@repo/web/tooling', import.meta.url), envDir),
  buildEnvironment: process.env.BUILD_ENVIRONMENT ?? '',
  // `.env.profile` loads after `.env.dev-server`, so a dev server under test
  // (`TARGET_URL`) gets the same address as a build.
  devServer: false,
  profile: PROFILE,
});

/**
 * The API the tested app was built with: `APP_REACT_API_URL` from the shell,
 * else from web's `.env.profile`, as the build gets it
 * (docs/template/build-profiles.md).
 * If you test an app that is already running (`TARGET_URL`), set it in the
 * shell to the value that app was built with.
 */
export const API_URL = (values.APP_REACT_API_URL ?? '').replace(/\/+$/, '');

// An empty address would make the tests answer every request, the app's own
// files included, and fail with errors that don't name the cause.
if (!API_URL) {
  throw new Error(
    'APP_REACT_API_URL is empty: set it in packages/web/.env.profile, or in the shell to the value a running app (TARGET_URL) was built with.',
  );
}

/**
 * True when the app uses the fake API built into it. The tests then don't add
 * their own.
 */
export const IN_APP_MOCK = API_URL === 'mock';
