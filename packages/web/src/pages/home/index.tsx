/**
 * Home page (`/`): what the template is, links to its demos, and one card per
 * main feature.
 */

import { useId } from 'react';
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
}

// Shortened from "Why this starter" in the root README.md: change both.
const features: Feature[] = [
  {
    icon: Package,
    title: 'Bundler-independent',
    text: 'One app on Vite, Rspack or esbuild. Switch with one setting.',
  },
  {
    icon: Layers,
    title: 'Ready-made stack',
    text: 'React 19, Tailwind CSS, shadcn/ui, TanStack Router and Query, Zustand and Zod.',
  },
  {
    icon: Share2,
    title: 'Shared logic',
    text: 'API calls, models and stores live in one package, ready to reuse in a mobile app, CLI or MCP server.',
  },
  {
    icon: Bot,
    title: 'Built for coding agents',
    text: 'Rules, skills and browser tools, so an agent can check its work in the running app.',
  },
  {
    icon: ShieldCheck,
    title: 'Tested on every bundler',
    text: 'Every pull request runs E2E tests and bundle size checks on all three.',
  },
  {
    icon: Cloud,
    title: 'AWS or Netlify',
    text: 'After a one-time setup, deploy with one command or from GitHub.',
  },
];

export function HomePage() {
  return (
    <>
      <HeroBackground />
      <section
        className="space-y-12 sm:space-y-16 sm:pt-12"
        aria-label="Home"
        data-testid="home-page"
      >
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-balance sm:text-4xl">Turborepo React starter</h1>
          <p className="max-w-xl text-lg text-balance text-foreground/75">
            Start with a working React app:{' '}
            <span className="whitespace-nowrap">bundler-independent</span>,
            tested in CI and ready to deploy.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3 empty:hidden">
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
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Card className="h-full">
                <CardHeader>
                  <Icon
                    className="mb-2 size-5 text-muted-foreground"
                    aria-hidden
                  />
                  <CardTitle>
                    <h2>{title}</h2>
                  </CardTitle>
                  <CardDescription>{text}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

/** The faint hexagon grid and slowly drifting glow behind the title. */
function HeroBackground() {
  const patternId = useId();

  return (
    // No `top` and no positioned parent, on purpose: the box starts where
    // `main` does, below a header of any height, yet spans the whole window.
    // `-mt-8` cancels the top padding of `main`.
    <div
      className="pointer-events-none absolute inset-x-0 -z-10 -mt-8 h-88 overflow-hidden"
      aria-hidden
    >
      <svg className="absolute inset-0 size-full mask-[radial-gradient(ellipse_60%_12rem_at_50%_10rem,black,rgb(0_0_0/0.6)_50%,rgb(0_0_0/0.15)_80%,transparent)] opacity-80">
        {/* One repeat: a hexagon, and the line down to the next row. `y` is set so
            the top of the first cards crosses the hexagons' straight sides, not
            their corners, on phones and wider windows. */}
        <pattern
          id={patternId}
          x="50%"
          y="-4"
          width="56"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          <path
            className="fill-none stroke-border"
            d="M28 0L56 16V48L28 64L0 48V16ZM28 64V96"
          />
        </pattern>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
      {/* Wider than the window, so its edges stay out of view as it drifts. */}
      <div className="absolute inset-y-0 -inset-x-96 bg-[radial-gradient(ellipse_32rem_11rem_at_50%_11rem,var(--primary),color-mix(in_oklab,var(--primary)_40%,transparent)_45%,transparent)] opacity-20 motion-safe:animate-glow-drift dark:opacity-45" />
    </div>
  );
}
