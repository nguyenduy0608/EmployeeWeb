import React, { useRef } from 'react';
import { Button, Space, Upload } from 'antd';
import { StorageName } from '@/contants';
import { downloadFile } from '@/utils';
import { CodeDrawer } from '../CodeDrawer';

interface OperationsProps {
    type: StorageName;
    saveTemplate: () => void;
    previewCode: () => string;
    exportCode: () => void;
    setTemplateList: (templateList: any[]) => void;
}
export const Operations = (props: OperationsProps) => {
    const { type, saveTemplate, previewCode, exportCode, setTemplateList } = props;
    const codeDrawerRef: any = useRef();

    return (
        <Space style={{ marginBottom: 10 }}>
            <Button type="primary" onClick={saveTemplate}>
                Lưu trữ
            </Button>
            <Button type="primary" onClick={() => codeDrawerRef.current.open(previewCode())}>
                Xem code
            </Button>
            <Button type="primary" onClick={exportCode}>
                Xuất mã
            </Button>
            <Button
                type="primary"
                onClick={() => downloadFile(`${type}Config.json`, localStorage.getItem(type) || '[]')}
            >
                Xuất mẫu
            </Button>
            <Upload
                accept=".json"
                showUploadList={false}
                beforeUpload={(file) => {
                    file.text().then((res) => {
                        localStorage.setItem(type, res);
                        setTemplateList(JSON.parse(res));
                    });
                    return false;
                }}
            >
                <Button type="primary">Nhập mẫu</Button>
            </Upload>
            <CodeDrawer ref={codeDrawerRef} />
        </Space>
    );
};
