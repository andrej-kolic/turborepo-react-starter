import { Link } from '@tanstack/react-router';

// TanStack Router sets data-status="active" on the link to the current page.
const linkClass = 'data-[status=active]:font-bold';

/** Links to each top-level page, shown under the header on all of them. */
export function MainNav() {
  return (
    <nav className="flex gap-4" aria-label="Main">
      <Link to="/" className={linkClass} activeOptions={{ exact: true }}>
        Home
      </Link>
      {/* demo: the todos feature */}
      <Link to="/todos" className={linkClass}>
        Todos
      </Link>
      {/* demo: the showcase feature */}
      <Link to="/showcase" className={linkClass}>
        Showcase
      </Link>
      <Link to="/settings" className={linkClass}>
        Settings
      </Link>
      <Link to="/about" className={linkClass}>
        About
      </Link>
    </nav>
  );
}
