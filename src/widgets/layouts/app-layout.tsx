import { Outlet } from 'react-router-dom';

import { AppFooter } from '@/widgets/marketing/footer';
import { AppHeader } from '@/widgets/navigation/app-header';

export function AppLayout() {
  return (
    <div className="min-h-full">
      <AppHeader />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
}
