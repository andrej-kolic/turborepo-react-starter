# One folder per feature in `packages/web/src/features/`, demos included

- Status: accepted
- Date: 2026-11-28

## Context

Demo code (showcase pages, error demos, the todo example) was spread across `packages/web/src/components/`, `hooks/`, `routes/` and the app entry files, next to real code (issue #237):

- A fork couldn't tell which files to delete.
- Nothing stopped real code from importing a demo.
- The starter is meant for large projects, which need a home for each feature that doesn't depend on the router's folder rules.

## Decision

- Each feature has one folder, `packages/web/src/features/<name>/`, holding its page component and everything only it uses. The demos are two features: `features/showcase/` and `features/todos/`.
- Shared code stays outside `features/`: `components/`, `hooks/`, `utils/`, `error-reporting/` and the app files at the root of `src/`, such as `settings.ts`.
- Route files in `routes/` only wire a page up: the address, the loader, and the page component imported from its feature.
- `pnpm lint` fails when shared code imports a feature, or one feature imports another. The rule is oxlint's `no-restricted-imports`, with one override per folder in `features/`, created from the folder names.
- A line outside the feature folders that a demo needs is marked `// demo:`.

## Rejected

- Demo components in `routes/showcase/-components/` (the router skips folders starting with `-`): it holds only demos and gives a real feature's non-page code no home.
- [Feature-Sliced Design](https://feature-sliced.design/docs/get-started/overview): every file goes in one of six fixed folders (app, pages, widgets, features, entities, shared), so the todo example alone would be split across four of them, and it needs its own lint plugin.
- The `import/no-restricted-paths` rule [bulletproof-react](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md) uses: oxlint 1.93 doesn't have it.

## Consequences

- Removing a feature means deleting its folder and its route files, then deleting its `demo:` lines and running the checks until they pass: [remove-demos.md](../remove-demos.md).
- The lint rule matches import text, not the file an import resolves to. A feature folder name that also appears in another import path, such as a package named `todos`, is reported too.
- A page used by more than one feature has no obvious home yet; it goes in `routes/`.
