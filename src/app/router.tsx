import { createBrowserRouter } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { SubjectPage } from '../pages/SubjectPage';
import { TicketPage } from '../pages/TicketPage';
import { ExamPage } from '../pages/ExamPage';
import { FreeModePage } from '../pages/FreeModePage';
import { StatisticsPage } from '../pages/StatisticsPage';
import { App } from './App';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'statistics', element: <StatisticsPage /> },
      { path: 'subjects/:subjectId', element: <SubjectPage /> },
      { path: 'subjects/:subjectId/exam', element: <ExamPage /> },
      { path: 'subjects/:subjectId/free', element: <FreeModePage /> },
      { path: 'subjects/:subjectId/tickets/:ticketId', element: <TicketPage /> },
    ],
  },
]);
