import { buttonVariants } from '@repo/ui/shadcn/button';
import { Link } from '@tanstack/react-router';
import { Settings } from 'lucide-react';
import LogoIcon from './assets/idea.svg'; // TODO: report for bad path
import { MainNav } from '../MainNav';
import { ThemeSwitch } from '../ThemeSwitch';

/**
 * The bar at the top of every page: logo and title (one link to the home
 * page), page links, theme button, and a gear button that opens the settings
 * page.
 */
export function Header({ title }: { title: string }) {
  return (
    <header className="border-b" data-testid="app-header">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-semibold no-underline"
          activeOptions={{ exact: true }}
        >
          {/* empty alt: the title next to it already names the link */}
          <img className="size-8" alt="" src={LogoIcon} />
          {title}
        </Link>
        <MainNav />
        <div className="ml-auto flex items-center">
          <ThemeSwitch />
          <Link
            to="/settings"
            aria-label="Settings"
            className={buttonVariants({ variant: 'ghost', size: 'icon' })}
          >
            <Settings />
          </Link>
        </div>
      </div>
    </header>
  );
}
