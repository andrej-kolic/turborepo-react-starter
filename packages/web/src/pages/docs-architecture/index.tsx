/**
 * Architecture page (`/docs/architecture`): a diagram of how the template's
 * parts connect, and why it is built this way.
 *
 * This file holds the content: texts, links and grid layout. `DiagramBox` and
 * `DiagramArrow` draw any content, so a repo made from the template replaces
 * this file and keeps those two.
 */

import { DiagramArrow } from './DiagramArrow';
import { DiagramBox } from './DiagramBox';

const codeUrl =
  'https://github.com/andrej-kolic/turborepo-react-starter/tree/main';

// Each name is the grid area of one box or arrow below. An arrow's area touches
// the two boxes it connects.
const gridAreas = {
  // Here, not a class: TypeScript rejects a style with only `--` properties.
  display: 'grid',
  '--phone-areas': `
    "apps      storybook"
    "apps      displays"
    "apps      ui"
    "wraps     builds"
    "web       web"
    "loads     next"
    "loads     reuses"
    "core      core"
    "calls-api calls-mock"
    "api       mock"
  `,
  '--desktop-areas': `
    "next      apps       apps"
    "next      wraps      wraps"
    "next      web        web"
    "reuses    loads      builds"
    "core      core       ui"
    "calls-api calls-mock displays"
    "api       mock       storybook"
  `,
};

const bundlers = ['Vite', 'Rspack', 'esbuild'];

const notes = [
  {
    title: 'The app doesn’t know its bundler',
    text: 'It is written as a library that each bundler only wraps, so switching takes one setting, not a migration.',
  },
  {
    title: 'The logic has no React in it',
    text: 'Anything that runs TypeScript can use it, so a second client starts with API calls, models and stores already written.',
  },
  {
    title: 'Every bundler is tested',
    text: 'Each pull request runs E2E tests and bundle size checks on all three.',
  },
];

export function ArchitecturePage() {
  return (
    <section
      className="space-y-10 sm:pt-4"
      aria-label="Architecture"
      data-testid="architecture-page"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-balance sm:text-4xl">
          How the template fits together
        </h1>
        <p className="max-w-xl text-lg text-balance text-foreground/75">
          One React app that runs on any of three bundlers, with its logic kept
          apart from its screens.
        </p>
      </div>

      <div className="space-y-5">
        <div
          className="grid-cols-2 gap-x-3 [grid-template-areas:var(--phone-areas)] md:grid-cols-3 md:gap-x-5 md:[grid-template-areas:var(--desktop-areas)]"
          style={gridAreas}
        >
          <DiagramBox
            className="[grid-area:apps]"
            name="apps/"
            description="Three thin wrappers around the same app; one setting picks which one runs."
            href={`${codeUrl}/apps`}
          >
            <ul className="mt-2 grid gap-2 text-center font-medium md:grid-cols-3">
              {bundlers.map((bundler) => (
                <li key={bundler} className="rounded-xl border py-1.5">
                  {bundler}
                </li>
              ))}
            </ul>
          </DiagramBox>
          <DiagramArrow
            className="[grid-area:wraps]"
            label="wraps"
            sentence="Each app in apps/ wraps @repo/web"
          />

          <DiagramBox
            className="[grid-area:web]"
            look="filled"
            name="@repo/web"
            description="The React app: its pages, features and routes."
            technologies="React 19, TanStack Router"
            href={`${codeUrl}/packages/web`}
          />
          <DiagramArrow
            className="[grid-area:loads]"
            label="loads data through"
            sentence="@repo/web loads data through @repo/core"
          />
          <DiagramArrow
            className="[grid-area:builds]"
            label="builds screens from"
            sentence="@repo/web builds screens from @repo/ui"
            up="phone"
          />

          <DiagramBox
            // On a phone it is right below @repo/web, with no arrow between.
            className="[grid-area:next] max-md:mt-4"
            look="dashed"
            name="Your next client"
            description="A mobile app, CLI or MCP server you could add without changing the shared logic."
          />
          <DiagramArrow
            className="[grid-area:reuses]"
            label="would reuse"
            sentence="Your next client would reuse @repo/core"
          />

          <DiagramBox
            className="[grid-area:core]"
            name="@repo/core"
            description="API calls, models, validation and stores in plain TypeScript, with no React."
            technologies="TanStack Query, Zustand, Zod"
            href={`${codeUrl}/packages/core`}
          />
          <DiagramBox
            className="[grid-area:ui]"
            name="@repo/ui"
            description="The components and the dark and light theme."
            technologies="shadcn/ui, Tailwind CSS"
            href={`${codeUrl}/packages/ui`}
          />
          <DiagramArrow
            className="[grid-area:calls-api]"
            label="calls over HTTP"
            sentence="@repo/core calls your API over HTTP"
          />
          <DiagramArrow
            className="[grid-area:calls-mock]"
            label="calls in development"
            sentence="@repo/core calls the mocked API in development"
          />

          <DiagramBox
            className="[grid-area:api]"
            look="dashed"
            name="Your API"
            description="The real server, set by one env variable."
          />
          <DiagramBox
            className="[grid-area:mock]"
            name="Mocked API"
            description="Answers in the browser, so the app runs with no server."
            technologies="MSW"
            href={`${codeUrl}/packages/core/src/mocks`}
          />
          <DiagramBox
            className="[grid-area:storybook]"
            name="Storybook"
            description="Shows each component on its own."
            technologies="Vite"
            href={`${codeUrl}/apps/ui-storybook`}
          />
          <DiagramArrow
            className="[grid-area:displays]"
            label="displays"
            sentence="Storybook displays @repo/ui"
            up="desktop"
          />
        </div>
        <p className="text-center text-sm text-foreground/75">
          Filled: the React app. Dashed: not part of the project.
        </p>
      </div>

      <ul className="grid gap-5 md:grid-cols-3 md:gap-7">
        {notes.map(({ title, text }) => (
          <li key={title}>
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-1.5 text-sm text-foreground/75">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
