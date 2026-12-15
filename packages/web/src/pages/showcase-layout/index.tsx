/**
 * Layout of every page under `/showcase`: the showcase menu, with the open page
 * next to it.
 */

import { Outlet } from '@tanstack/react-router';
import { ShowcaseNav } from '../../features/showcase/components/ShowcaseNav';

export function ShowcaseLayout() {
  return (
    <div className="flex flex-col gap-8 sm:flex-row">
      <ShowcaseNav />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  );
}
