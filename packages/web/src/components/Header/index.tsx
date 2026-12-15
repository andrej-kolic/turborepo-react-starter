import React from 'react';
import { getLogger } from '@repo/commons';
import LogoIcon from './assets/idea.svg'; // TODO: report for bad path
import { getEnvironmentVariables } from '../../config/environment';
import { ThemeSwitch } from '../ThemeSwitch';

const log = getLogger('web:components:header');

export function Header({ title }: { title: string }) {
  const handleClick: React.MouseEventHandler<HTMLHeadingElement> = (event) => {
    // demo: a click handler on the header title
    log.debug('title clicked', event);
  };

  const { APP_REACT_VERSION, BUILD_ENVIRONMENT } = getEnvironmentVariables();

  return (
    <header className="flex items-center gap-5" data-testid="app-header">
      <img
        className="relative top-1.25 -left-1.25 w-25"
        alt="Logo"
        src={LogoIcon}
      />
      {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- demo click handler */}
      <div className="text-5xl text-glow" onClick={handleClick}>
        {title}
        <span className="pl-[1em] text-2xl opacity-50">
          v{APP_REACT_VERSION} - {BUILD_ENVIRONMENT}
        </span>
      </div>
      <div className="ml-auto">
        <ThemeSwitch />
      </div>
    </header>
  );
}
