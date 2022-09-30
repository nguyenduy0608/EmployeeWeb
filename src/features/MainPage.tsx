import routes from '@/config/routes';
import PageLayout from '@/layout';
import React from 'react';
import { useRoutes } from 'react-router-dom';

const MainPage = () => {
    let element = useRoutes(routes);

    return element;
};

export default PageLayout(MainPage);
