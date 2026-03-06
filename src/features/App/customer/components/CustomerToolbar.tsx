import { PlusOutlined } from '@ant-design/icons';
import { Button, Typography } from 'antd';
import React from 'react';

type Props = {
    onAdd: () => void;
};

const CustomerToolbar = ({ onAdd }: Props) => {
    return (
        <div className="gx-d-flex gx-justify-content-between gx-align-items-center gx-mb-3">
            <Typography.Title level={4} className="gx-mb-0">
                Danh sách user
            </Typography.Title>
            <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
                Thêm user
            </Button>
        </div>
    );
};

export default React.memo(CustomerToolbar);
