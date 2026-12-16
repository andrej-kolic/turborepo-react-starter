import { Link } from '@tanstack/react-router';

// TanStack Router sets data-status="active" on the link to the current page.
const linkClass =
  'text-muted-foreground no-underline hover:text-foreground data-[status=active]:text-foreground';

/** Links to each top-level page, shown in the header on all of them. */
export function MainNav() {
  return (
    <nav
      className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium max-sm:order-last max-sm:w-full"
      aria-label="Main"
    >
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
      <Link to="/architecture" className={linkClass}>
        Architecture
      </Link>
      <Link to="/settings" className={linkClass}>
        Settings
      </Link>
    </nav>
  );
}
