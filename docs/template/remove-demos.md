# Remove the demos

The template repo ships two demo features: the todo app (`/todos`) and the showcase (`/showcase`), with its asset, error and scroller pages. Each lives in its own folders, and every line outside them that a demo needs is marked `demo:`. [T0023-feature-folders-in-web](decisions/T0023-feature-folders-in-web.md).

1. Delete the demo folders and route files:

   ```bash
   rm -r packages/web/src/features/todos packages/web/src/features/showcase \
     packages/web/src/pages/todos packages/web/src/pages/showcase* \
     packages/web/src/routes/showcase packages/web/src/routes/todos.tsx \
     packages/web/src/routes/todos.lazy.tsx packages/core/src/todos \
     packages/web/public/readme.txt packages/web/public/images/image-file.svg
   ```

2. Find the marked lines:

   ```bash
   git grep -nE 'demo: the (todos|showcase)'
   ```

   - A file whose first line is `// demo: the … feature, whole file`: delete the file.
   - A mark on a line of its own: delete it and the element or block right below it.
   - Any other line with the mark, such as an import or a table row: delete the line.

   Other `// demo:` lines, such as the click handler on the card title, don't belong to these features; delete them whenever you like.

3. Replace what describes the template, not your app. The E2E tests use the parts to keep.

   - Home page, `packages/web/src/pages/home/index.tsx`: replace the title, subtitle and cards. Keep the `home-page` test ID and one `<h1>`.
   - Architecture page, `packages/web/src/pages/docs-architecture/index.tsx`: replace the texts, links and grid layout with your project's, and update its test in `__test__/`. Keep the `architecture-page` test ID and one `<h1>`, and the files that draw the boxes and arrows, `DiagramBox.tsx` and `DiagramArrow.tsx`. In the root `README.md`, replace the screenshot of the diagram and its link.
   - Environments page, `packages/web/src/pages/docs-environments/index.tsx`: replace `deployments` with your stages, their addresses and each one's API, and update its tests in `__test__/`. Keep the `environments-page` test ID and one `<h1>`.
   - Storybook link in the docs menu, `packages/web/src/config/links.ts`: replace `STORYBOOK_URL` with the address of your published Storybook, and update the test in `packages/web/src/pages/docs-layout/__test__/`. If you don't publish one, delete the link from `packages/web/src/pages/docs-layout/DocsNav/index.tsx`.
   - Footer, `packages/web/src/components/Footer/index.tsx`: replace the GitHub link. Keep the `app-footer` test ID, and the version, environment and bundler.

4. Regenerate the route tree and format:

   ```bash
   pnpm --filter @repo/web generate:routes
   pnpm format:code
   ```

5. Fix what the checks report, and run them until they pass:

   ```bash
   pnpm check:type
   pnpm check:unused   # for example @msw/data in packages/core/package.json, once no feature has mocks
   pnpm check:links    # links in docs/template/ to the deleted files
   pnpm lint && pnpm test && pnpm e2e
   pnpm check:page-split   # page entries for the deleted routes
   ```

Removing the showcase also removes the E2E tests of the route error and app error screens, and the smoke test's check that a two-level-deep page loads its assets. Add tests like them for your own pages.
