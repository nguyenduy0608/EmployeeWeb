import LoginPage from '@/features/Auth/Login/pages';
import HomePage from '@/features/App/home/page';
import CustomerPage from '@/features/App/customer/pages';
import NotFoundPage from '@/features/Notfound';
import RegisterPage from '@/features/Auth/Register';
import StoryBookPage from '@/features/App/storybook/page';
import WidgetPage from '@/features/App/widget/page';
import IntroductionPage from '@/features/App/introduction/page';
import TimeLinePage from '@/features/App/widget/page/timeline';
import PricingPage from '@/features/App/widget/page/pricing';

// định nghĩa router
export const routerPage = {
    // public....

    // private....
    home: '/',
    coding: '/coding',
    widget: '/dashboard/widget',
    timeline: '/dashboard/timeline',
    pricing: '/dashboard/pricing',
    customer: '/customer',
    storybook: '/storybook',
    // auth....
    login: '/auth/login',
    register: '/auth/register',
};

// public chứa những router không cần đăng nhập hoặc web view
const PublicRoutes = [{ path: '*', element: <NotFoundPage /> }];

// private router khi đã đăng nhập
const PrivateRoutes = [
    {
        path: routerPage.home,
        element: <IntroductionPage />,
    },
    {
        path: routerPage.coding,
        element: <HomePage />,
    },
    {
        path: routerPage.widget,
        element: <WidgetPage />,
    },
    {
        path: routerPage.timeline,
        element: <TimeLinePage />,
    },
    {
        path: routerPage.pricing,
        element: <PricingPage />,
    },
    {
        path: routerPage.storybook,
        element: <StoryBookPage />,
    },
    ...PublicRoutes,
];

// auth router khi chưa đăng nhập
const AuthRoutes = [
    {
        path: routerPage.login,
        element: <LoginPage />,
    },
    {
        path: routerPage.register,
        element: <RegisterPage />,
    },
    ...PublicRoutes,
];

export { PrivateRoutes, AuthRoutes };
