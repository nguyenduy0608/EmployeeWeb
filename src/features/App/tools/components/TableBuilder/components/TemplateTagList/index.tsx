import React from 'react';
import { Modal, Space, Tag } from 'antd';
import { AnyObject } from '@/types';

interface TemplateTagListProps {
    templateId: string;
    templateList: AnyObject[];
    setTemplateList: (templateList: any[]) => void;
    templateClick: (template: any) => void;
}

export const TemplateTagList = (props: TemplateTagListProps) => {
    const { templateId, templateList, setTemplateList, templateClick } = props;
    if (templateList.length) {
        return (
            <div>
                <Space align="center" style={{ marginBottom: 10 }}>
                    <span>Danh sách mẫu ：</span>
                    {templateList.map((item, index) => (
                        <Tag
                            key={item.templateId}
                            color="blue"
                            closable
                            style={{ cursor: 'pointer', marginBottom: 0 }}
                            onClose={() => {
                                templateList.splice(index, 1);
                                setTemplateList([...templateList]);
                            }}
                            onClick={() => {
                                if (templateId === item.templateId) templateClick(item);
                                else
                                    Modal.confirm({
                                        title: 'Thay thế mẫu',
                                        content:
                                            'Việc thay thế mẫu sẽ mất cấu hình hiện tại. Bạn có muốn xác nhận việc thay thế không?',
                                        onOk: () => {
                                            templateClick(item);
                                        },
                                    });
                            }}
                        >
                            {item.templateName}
                        </Tag>
                    ))}
                </Space>
            </div>
        );
    }
    return null;
};
