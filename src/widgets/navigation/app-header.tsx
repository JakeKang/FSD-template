import { Link, NavLink } from 'react-router-dom';

export function AppHeader() {
  return (
    <header className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="font-semibold">
          FSD
        </Link>
        <nav className="flex gap-4 text-sm" aria-label="주요 메뉴">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'text-black' : 'text-gray-500 hover:text-black'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? 'text-black' : 'text-gray-500 hover:text-black'
            }
          >
            About
          </NavLink>
          <NavLink
            to="/board"
            className={({ isActive }) =>
              isActive ? 'text-black' : 'text-gray-500 hover:text-black'
            }
          >
            Board
          </NavLink>
          <NavLink
            to="/faq"
            className={({ isActive }) =>
              isActive ? 'text-black' : 'text-gray-500 hover:text-black'
            }
          >
            FAQ
          </NavLink>
        </nav>
        <div className="flex items-center gap-2" />
      </div>
    </header>
  );
}
