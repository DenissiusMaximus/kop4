import { createBrowserRouter } from 'react-router';
import Layout from '../ui/components/Layout/Layout.jsx';
import CountryPage from '../ui/country/CountryPage.jsx';
import DashboardPage from '../ui/dashboard/DashboardPage.jsx';
import NotFoundPage from '../ui/not-found/NotFoundPage.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'country/:iso', element: <CountryPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
