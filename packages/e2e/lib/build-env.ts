import { join } from 'node:path';
import { readEnvFiles } from '@repo/dev-tools/config/environment';
import { packageDir } from '@repo/dev-tools/config/package-dir';
import { envDir } from '@repo/web/tooling';
import { PROFILE } from './build-profile';

/**
 * The `APP_REACT_*` values the tested app was built with, such as
 * `{ APP_REACT_TITLE: 'Web App', ... }`: from the shell, else from web's env
 * files, as the build gets them (docs/template/build-profiles.md).
 * If you test an app that is already running (`TARGET_URL`) and it was built
 * with other values than the files have, set those in the shell.
 */
export const BUILD_ENV = readEnvFiles({
  envDir: join(packageDir('@repo/web/tooling', import.meta.url), envDir),
  buildEnvironment: process.env.BUILD_ENVIRONMENT ?? '',
  // `.env.profile` loads after `.env.dev-server`, so a dev server under test
  // (`TARGET_URL`) gets the same address as a build.
  devServer: false,
  profile: PROFILE,
});
