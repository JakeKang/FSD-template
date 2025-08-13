import { Link } from 'react-router-dom';

import { Container } from '@/shared/ui/container';

export function AppFooter() {
  return (
    <footer className="border-t bg-white">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} FSD Corp. All rights reserved.
        </p>
        <nav className="flex items-center gap-4 text-sm text-gray-600">
          <Link to="/about" className="hover:text-black">
            About
          </Link>
          <Link to="/board" className="hover:text-black">
            Board
          </Link>
        </nav>
      </Container>
    </footer>
  );
}
