import { Spin } from 'antd';
import React from 'react';
import { HashLoader } from 'react-spinners';
import styled from 'styled-components';
import GlobalStyle from './config/global.style';
import { LOADING_COLOR } from './config/theme';
import MainPage from './features/MainPage';

function App() {
    const [appLoading, setAppLoading] = React.useState(true);

    // loading when going to app
    React.useEffect(() => {
        const timer = window.setTimeout(() => setAppLoading(false), 2000);
        return () => window.clearTimeout(timer);
    }, []);

    return (
        <SpinLoadingStyled spinning={appLoading} indicator={<HashLoader color={LOADING_COLOR} loading size={60} />}>
            <MainPage />
            {/* define default style */}
            <GlobalStyle />
        </SpinLoadingStyled>
    );
}

const SpinLoadingStyled = styled(Spin)`
    &&& {
        top: 20%;
    }
`;

export default App;
