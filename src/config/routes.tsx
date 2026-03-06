import CustomerPage from '@/features/App/customer/pages';
import { Navigate } from 'react-router-dom';

export const routerPage = {
    customer: '/customer',
};

const AppRoutes = [
    {
        path: routerPage.customer,
        element: <CustomerPage />,
    },
    {
        path: '*',
        element: <Navigate to={routerPage.customer} replace />,
    },
];

export { AppRoutes };
