import { createBrowserRouter } from 'react-router-dom';

import { AboutPage } from '@/pages/about';
import { BoardPage } from '@/pages/board';
import { FaqPage } from '@/pages/faq';
import { HomePage } from '@/pages/home';
import { NotFoundPage } from '@/pages/not-found';
import { AppLayout } from '@/widgets/layouts/app-layout';

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'board', element: <BoardPage /> },
      { path: 'faq', element: <FaqPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
