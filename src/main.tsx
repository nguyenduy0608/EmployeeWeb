import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ErrorBoundary from './features/Error/ErrorBoundary';
import { BrowserRouter } from 'react-router-dom';
import { H } from 'highlight.run';
import { ErrorBoundary as ErrorBoundaryLibra } from '@highlight-run/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './config/queryClient';
// import css
import 'antd/dist/antd.min.css';
import './overiseStyle/style.min.css';
import './assets/vendors/styles.css';

H.init('jdk0mve5');
H.init('jdk0mve5', {
    environment: 'production',
    enableStrictPrivacy: false,
});
H.identify('khanhandli@gmail.com', {
    id: '8909b017-c0d9-4cc2-90ae-fb519c9e028a',
    phone: '867-5309',
});

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <ErrorBoundaryLibra showDialog>
        <BrowserRouter>
            <QueryClientProvider client={queryClient}>
                <ErrorBoundary>
                    <App />
                </ErrorBoundary>
            </QueryClientProvider>
        </BrowserRouter>
    </ErrorBoundaryLibra>,
);
