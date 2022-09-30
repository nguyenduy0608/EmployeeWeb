import { Spin } from 'antd';
import React from 'react';
import { HashLoader } from 'react-spinners';
import styled from 'styled-components';
import { LOADING_COLOR } from './config/theme';
import { APP_LOADING } from './context/types';
import MainPage from './features/MainPage';
import useCallContext from './hooks/useCallContext';

function App() {
    const { state, dispatch } = useCallContext();

    React.useEffect(() => {
        setTimeout(() => {
            dispatch({ type: APP_LOADING, payload: false });
        }, 3000);
    }, []);

    return (
        <SpinLoadingStyled
            spinning={state.appLoading}
            indicator={<HashLoader color={LOADING_COLOR} loading size={60} />}
        >
            <MainPage />
        </SpinLoadingStyled>
    );
}

const SpinLoadingStyled = styled(Spin)`
    &&& {
        top: 20%;
    }
`;

export default App;
