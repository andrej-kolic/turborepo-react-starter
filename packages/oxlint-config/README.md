# `@repo/oxlint-config`

Shared [oxlint](https://oxc.rs/docs/guide/usage/linter.html) configs. Each package's `oxlint.config.ts` exports one of them:

- `@repo/oxlint-config/base`: TypeScript packages without React.
- `@repo/oxlint-config/react`: React packages.
- `@repo/oxlint-config/cli`: Node CLI packages in plain JS: `base` with console output allowed.

Type-aware rules run through the `--type-aware` flag in each package's `lint` script: oxlint rejects the `typeAware` option in a package config when it runs from the repo root, as lint-staged does.

## Comment line length

Every config fails a comment line longer than 80 characters, the same width oxfmt wraps code at. The rule is `@stylistic/max-len` from `@stylistic/eslint-plugin`, because oxlint has no line-length rule of its own.

- It checks whole-line comments: `//` lines, every line of a `/* */` or `/** */` block, JSDoc tags such as `@param`, and `{/* */}` in JSX.
- It skips a comment after code on the same line (`code; // why`), a line with a URL, and an `oxlint-disable` or `oxlint-enable` line.
- It only checks packages that have an `oxlint.config.ts`. This package, `knip.ts` and the root `scripts/` folder have none, so wrap their comments without a check.

No tool wraps comments, so wrap a long one by hand at 80 and keep its words: oxfmt and Prettier never break a comment.

Why: [Comment lines wrap at 80, checked by lint and wrapped by hand](../../docs/template/decisions/0024-comment-lines-wrap-at-80.md)
