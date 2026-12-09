/**
 * commitlint configuration: Conventional Commits, checked by the
 * `.husky/commit-msg` hook and the `Verify: Commits` workflow.
 * https://commitlint.js.org/reference/configuration.html
 */

export default {
  extends: ['@commitlint/config-conventional'],
  // Dependabot's headers name every path and group, often past 72 characters,
  // and can't be shortened; .github/dependabot.yml sets this prefix, and the
  // scope is `deps` or, for dev dependencies, `deps-dev`:
  // `chore(deps-dev): bump @tanstack/router-cli from 1.168.0 to 1.168.1 …`.
  ignores: [(message) => /^chore\(deps(-dev)?\): bump /.test(message)],
  rules: {
    // Hard limit; aim for 50. GitHub truncates longer subjects.
    'header-max-length': [2, 'always', 72],
  },
};
