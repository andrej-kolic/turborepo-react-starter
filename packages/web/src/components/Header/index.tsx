import React from 'react';
import { getLogger } from '@repo/commons';
import LogoIcon from './assets/idea.svg'; // TODO: report for bad path
import { MainNav } from '../MainNav';
import { ThemeSwitch } from '../ThemeSwitch';

const log = getLogger('web:components:header');

/** The bar at the top of every page: logo, title, page links, theme button. */
export function Header({ title }: { title: string }) {
  const handleClick: React.MouseEventHandler<HTMLHeadingElement> = (event) => {
    // demo: a click handler on the header title
    log.debug('title clicked', event);
  };

  return (
    <header className="border-b" data-testid="app-header">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <img className="size-8" alt="Logo" src={LogoIcon} />
          {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- demo click handler */}
          <div className="text-lg font-semibold" onClick={handleClick}>
            {title}
          </div>
        </div>
        <MainNav />
        <div className="ml-auto">
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
