import { lazy, Suspense } from 'react';
import type { ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { App } from './App';

const HomePage = lazy(() => import('../pages/HomePage').then((module) => ({ default: module.HomePage })));
const SubjectPage = lazy(() => import('../pages/SubjectPage').then((module) => ({ default: module.SubjectPage })));
const TicketPage = lazy(() => import('../pages/TicketPage').then((module) => ({ default: module.TicketPage })));
const ExamPage = lazy(() => import('../pages/ExamPage').then((module) => ({ default: module.ExamPage })));
const FreeModePage = lazy(() => import('../pages/FreeModePage').then((module) => ({ default: module.FreeModePage })));
const StatisticsPage = lazy(() => import('../pages/StatisticsPage').then((module) => ({ default: module.StatisticsPage })));

function PageLoader() {
  return <div className="container page"><p className="muted">Загрузка страницы...</p></div>;
}

function withSuspense(element: ReactNode) {
  return <Suspense fallback={<PageLoader />}>{element}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'statistics', element: withSuspense(<StatisticsPage />) },
      { path: 'subjects/:subjectId', element: withSuspense(<SubjectPage />) },
      { path: 'subjects/:subjectId/exam', element: withSuspense(<ExamPage />) },
      { path: 'subjects/:subjectId/free', element: withSuspense(<FreeModePage />) },
      { path: 'subjects/:subjectId/tickets/:ticketId', element: withSuspense(<TicketPage />) }
    ]
  }
]);
