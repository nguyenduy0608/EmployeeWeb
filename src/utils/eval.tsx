import React from 'react';
import { Tooltip } from 'antd';
import dayjs from 'dayjs';

// Nếu bạn không gọi nó ở đây, nó sẽ là Tree-Shaking. Các mô-đun được sử dụng bởi eval bên dưới, chẳng hạn như dayjs, sẽ không báo cáo lỗi.
dayjs();
<Tooltip />;
// eslint-disable-next-line @typescript-eslint/no-unused-expressions
React;

export const $eval = (string: any) => {
    return eval(string);
};
