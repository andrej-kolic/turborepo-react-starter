# Where React code goes is an agent rule, not lint

- Status: accepted
- Date: 2026-12-05

## Context

The template needs one architecture for React code, whoever writes it: what a component holds, where hooks, effects and domain logic go, and where a feature's components live. It can be held in place by lint rules (`react/no-multi-comp`, `max-lines`, `max-lines-per-function`, imports restricted per folder) or by an agent rule.

## Decision

- [`.rulesync/rules/react.md`](../../../.rulesync/rules/react.md) says where React code goes: a component holds JSX and trivial hook calls; a hook sits by who uses it (component folder, feature `hooks/`, `src/hooks/`); an effect only syncs with something outside React.
- [`AGENTS.md`](../../../AGENTS.md) says that logic every client shares goes in `@repo/core`. It is not in the React rule: a client may have no React, and every agent loads `AGENTS.md` at session start, before it opens a file.
- The template's demos follow it, so an agent copying them copies the rule.
- No lint rule checks component size or which folder may import which.

## Rejected

- `react/no-multi-comp`: Airbnb, Kent C. Dodds and Shopify turn it off; eslint-plugin-react's recommended set, eslint-config-next and the Vercel style guide don't set it. React's docs keep a private component in the same file, and oxlint counts every function component as stateless, so `ignoreStateless` turns the rule off for them.
- `max-lines` and `max-lines-per-function`: off in Airbnb and Shopify; Kent C. Dodds sets 2500 lines per file and no function limit. No source gave the 150, and a line count doesn't say where logic belongs.
- Import rules (`no-restricted-imports` per folder, or eslint-plugin-boundaries through oxlint's `jsPlugins`, both tested on oxlint 1.95): which packages a component may not import depends on the project's SDKs, and the template has none. A repo made from it can add them in its own config.

## Consequences

- Nothing fails a check when code breaks the rule; review catches it.
- Claude Code and Cursor load the React rule only once a `.ts` or `.tsx` file is opened.
- The demos moved: components into `components/`, and two hooks out of `TodosPage` and `DynamicList`.
