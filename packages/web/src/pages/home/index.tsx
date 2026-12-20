/**
 * Home page (`/`): what the template is, links to its demos and its
 * architecture, and one card per main feature, each linking to its section of
 * `docs/template/features.md`.
 */

import { Link } from '@tanstack/react-router';
import { buttonVariants } from '@repo/ui/shadcn/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@repo/ui/shadcn/card';
import {
  Bot,
  Cloud,
  Layers,
  Package,
  Share2,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
  /** A heading anchor in features.md, such as `test-it` for "## Test it". */
  section: string;
}

// The cards link to GitHub, not to a page in the app, so the template's
// longer text has one copy, which a repo made from it can link to as well.
const featuresUrl =
  'https://github.com/andrej-kolic/turborepo-react-starter/blob/main/docs/template/features.md';

// Shortened from "Why this starter" in the root README.md: change both.
const features: Feature[] = [
  {
    icon: Package,
    title: 'Bundler-independent',
    text: 'One app on Vite, Rspack or esbuild. Switch with one setting.',
    section: 'share-code-across-bundlers-and-clients',
  },
  {
    icon: Layers,
    title: 'Ready-made stack',
    text: 'React 19, Tailwind CSS, shadcn/ui, TanStack Router and Query, Zustand and Zod.',
    section: 'build-the-app',
  },
  {
    icon: Share2,
    title: 'Shared logic',
    text: 'API calls, models and stores live in one package, ready to reuse in a mobile app, CLI or MCP server.',
    section: 'share-code-across-bundlers-and-clients',
  },
  {
    icon: Bot,
    title: 'Built for coding agents',
    text: 'Rules, skills and browser tools, so an agent can check its work in the running app.',
    section: 'work-with-coding-agents',
  },
  {
    icon: ShieldCheck,
    title: 'Tested on every bundler',
    text: 'Every pull request runs E2E tests and bundle size checks on all three.',
    section: 'test-it',
  },
  {
    icon: Cloud,
    title: 'AWS or Netlify',
    text: 'After a one-time setup, deploy with one command or from GitHub.',
    section: 'ship-and-monitor-it',
  },
];

export function HomePage() {
  return (
    <section
      className="space-y-12 sm:space-y-16 sm:pt-12"
      aria-label="Home"
      data-testid="home-page"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-balance sm:text-4xl">Turborepo React starter</h1>
        <p className="max-w-xl text-lg text-balance text-foreground/75">
          Start with a working React app:{' '}
          <span className="whitespace-nowrap">bundler-independent</span>, tested
          in CI and ready to deploy.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {/* demo: the todos feature */}
          <Link
            to="/todos"
            className={buttonVariants({ className: 'no-underline' })}
          >
            Open the todo demo
          </Link>
          {/* demo: the showcase feature */}
          <Link
            to="/showcase"
            className={buttonVariants({
              variant: 'secondary',
              className: 'no-underline',
            })}
          >
            See the showcase
          </Link>
          <Link
            to="/docs/architecture"
            className={buttonVariants({
              variant: 'secondary',
              className: 'no-underline',
            })}
          >
            See the architecture
          </Link>
        </div>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text, section }) => (
          <li key={title}>
            <Card className="h-full">
              <CardHeader>
                <Icon
                  className="mb-2 size-5 text-muted-foreground"
                  aria-hidden
                />
                <CardTitle>
                  <h2>
                    <a href={`${featuresUrl}#${section}`}>{title}</a>
                  </h2>
                </CardTitle>
                <CardDescription>{text}</CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
