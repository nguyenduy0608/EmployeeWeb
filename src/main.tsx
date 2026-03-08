import React from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider } from 'antd';
import viVN from 'antd/lib/locale/vi_VN';
import moment from 'moment';
import 'moment/locale/vi';
import App from './App';
import ErrorBoundary from './features/Error/ErrorBoundary';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary as ErrorBoundaryLibra } from '@highlight-run/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './config/queryClient';
// import css
import 'antd/dist/antd.min.css';
import './overiseStyle/style.min.css';
import './assets/vendors/styles.css';

moment.locale('vi');

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <ErrorBoundaryLibra showDialog>
        <BrowserRouter>
            <QueryClientProvider client={queryClient}>
                <ErrorBoundary>
                    <ConfigProvider locale={viVN}>
                        <App />
                    </ConfigProvider>
                </ErrorBoundary>
            </QueryClientProvider>
        </BrowserRouter>
    </ErrorBoundaryLibra>,
);
