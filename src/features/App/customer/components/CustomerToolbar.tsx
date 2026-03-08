import PlusOutlined from '@ant-design/icons/PlusOutlined';
import { Button, Typography } from 'antd';
import React from 'react';

type Props = {
    onAdd: () => void;
};

const CustomerToolbar = ({ onAdd }: Props) => {
    return (
        <div className="gx-d-flex gx-justify-content-between gx-align-items-center gx-mb-3">
            <Typography.Title level={4} className="gx-mb-0">
                Danh sách nhân viên
            </Typography.Title>
            <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
                Thêm nhân viên
            </Button>
        </div>
    );
};

export default React.memo(CustomerToolbar);
