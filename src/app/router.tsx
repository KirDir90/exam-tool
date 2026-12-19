import { createBrowserRouter } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { SubjectPage } from '../pages/SubjectPage';
import { TicketPage } from '../pages/TicketPage';
import { App } from './App';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'subjects/:subjectId', element: <SubjectPage /> },
      { path: 'subjects/:subjectId/tickets/:ticketId', element: <TicketPage /> },
    ],
  },
]);
