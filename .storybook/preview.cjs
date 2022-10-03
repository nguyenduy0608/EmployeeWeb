// import css
import 'antd/dist/antd.min.css';
import '../src/overiseStyle/style.min.css';

export const parameters = {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
        matchers: {
            color: /(background|color)$/i,
            date: /Date$/,
        },
    },
};
