import { AppRoutes } from '@/config/routes';
import { tourConfig } from '@/config/tour';
import PageLayout from '@/layout';
import React from 'react';
import { useRoutes } from 'react-router-dom';
import Tour from 'reactour';

// config routes
const MainPage = () => {
    const [isTourOpen, setIsTourOpen] = React.useState(false);

    const element = useRoutes(AppRoutes);

    return (
        <>
            {element}
            <Tour
                onRequestClose={() => setIsTourOpen(false)}
                steps={tourConfig}
                isOpen={isTourOpen}
                className="helper"
                rounded={5}
                accentColor="red"

                // onAfterOpen={this.disableBody}
                // onBeforeClose={this.enableBody}
            />
        </>
    );
};

export default PageLayout(MainPage);
