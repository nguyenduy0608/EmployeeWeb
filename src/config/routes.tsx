import CustomerPage from '@/features/customer/pages';
import NotFoundPage from '../components/NotFound';
import HomePage from '../features/home/page';

const routes = [
    {
        path: '/',
        element: <HomePage />,
    },
    {
        path: '/customer',
        element: <CustomerPage />,
    },
    { path: '*', element: <NotFoundPage /> },
];

export default routes;
