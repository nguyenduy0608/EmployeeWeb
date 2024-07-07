import { message, notification } from 'antd';
import moment from 'moment';
import prettier from 'prettier';
import parserBabel from 'prettier/parser-babel';

// send notification
type NotificationType = 'success' | 'info' | 'warning' | 'error';

export const Notification = (status: NotificationType, msg: any) => {
    if (status !== 'error') {
        notification[status]({
            message: 'Thông báo',
            description: msg,
        });
    } else {
        notification[status]({
            message: 'Thông báo',
            description: msg,
        });
    }
};

// moment time to DD/MM/YYYY or ...'
export const momentToStringDate = (date: string | Date, type = 'date') => {
    switch (type) {
        case 'date':
            return date ? moment(date).format('DD/MM/YYYY') : '';
        case 'dateTime':
            return moment(date).format('HH:mm DD/MM/YYYY');
        case 'time':
            return moment(date).format('HH:mm');
        default:
            return '';
    }
};

// create function format number 100000 to 100.000
export const currencyFormat = (number: number) => {
    return number?.toString()?.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');
};

// cover DD/MM/YYYY to YYYY-MM-DD
export const getDateFormat = (date: any) => {
    return date.split('/').reverse().join('-');
};

// check all field value empty in object
export const checkEmptyAllFieldInObject = (obj: any) => {
    return Object.values(obj).every((x) => x || x === 0);
};

// generator uuid
export function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = (Math.random() * 16) | 0,
            v = c == 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}

// function download file cannot open blank page
// export const downloadFile = (fileLink: string) => {
//     fetch(fileLink, {
//         method: 'GET',
//         headers: {
//             'Content-Type': 'application/pdf',
//         },
//     })
//         .then((response) => response.blob())
//         .then((blob) => {
//             // Create blob link to download
//             const url = window.URL.createObjectURL(new Blob([blob]));
//             const link: any = document.createElement('a');
//             link.href = url;
//             link.setAttribute('download', fileLink.slice(fileLink.lastIndexOf('/') + 1));

//             // Append to html link element page
//             document.body.appendChild(link);

//             // Start download
//             link.click();

//             // Clean up and remove the link
//             link.parentNode.removeChild(link);
//         });
// };

// format size file
export function formatBytes(bytes: number, decimals = 2) {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

// timing wait
export const wait = (timeout: number) => {
    return new Promise((resolve: any) => setTimeout(resolve, timeout));
};

// 下载文件
export const downloadFile = (fileName: string, content: string, fileType = 'text/plain') => {
    // 创建Blob对象表示要下载的数据
    const blob = new Blob([content], { type: fileType });

    // 创建一个指向Blob的URL
    const url = URL.createObjectURL(blob);

    // 创建隐藏的可下载链接
    const link = document.createElement('a');
    link.style.display = 'none';
    link.href = url;
    link.download = fileName;

    // 触发点击以下载文件
    document.body.appendChild(link);
    link.click();

    // 清理
    window.URL.revokeObjectURL(url);
    document.body.removeChild(link);
};

export const copy = (value: string) => {
    // 动态创建 textarea 标签
    const textarea = document.createElement('textarea');
    // 将该 textarea 设为 readonly 防止 iOS 下自动唤起键盘，同时将 textarea 移出可视区域
    textarea.readOnly = true;
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    // 将要 copy 的值赋给 textarea 标签的 value 属性
    textarea.value = value;
    // 将 textarea 插入到 body 中
    document.body.appendChild(textarea);
    // 选中值并复制
    textarea.select();
    const result = document.execCommand('Copy');
    if (result) {
        message.success('复制成功！'); // 可根据项目UI仔细设计
    }
    document.body.removeChild(textarea);
};

/**
 * 生成短UUID
 */
export const shortUuid = () => {
    return 'xxxxxx'.replace(/x/g, function () {
        return Math.floor(Math.random() * 16).toString(16);
    });
};

// 用prettier 格式化代码
export const prettierCode = (content: string) => {
    return prettier.format(content, {
        parser: 'babel',
        plugins: [parserBabel],
    });
};
