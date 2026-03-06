import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/lib/table';
import React from 'react';
import type { Customer } from '../types';

type Props = {
    customers: Customer[];
    loading?: boolean;
    onEdit: (customer: Customer) => void;
    onDelete: (id: string) => void;
};

const CustomerTable = ({ customers, loading, onEdit, onDelete }: Props) => {
    const columns: ColumnsType<Customer> = [
        {
            title: 'Họ tên',
            dataIndex: 'fullName',
            key: 'fullName',
        },
        {
            title: 'Ngày sinh',
            dataIndex: 'dob',
            key: 'dob',
            align: 'center',
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Điện thoại',
            dataIndex: 'phone',
            key: 'phone',
            align: 'center',
        },
        {
            title: 'Địa chỉ',
            dataIndex: 'address',
            key: 'address',
        },
        {
            title: 'Thao tác',
            key: 'actions',
            align: 'center',

            width: 120,
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="text"
                        icon={<EditOutlined />}
                        onClick={() => onEdit(record)}
                        aria-label={`Sửa ${record.fullName}`}
                    />
                    <Popconfirm
                        title="Bạn có chắc muốn xóa user này?"
                        okText="Xóa"
                        cancelText="Hủy"
                        onConfirm={() => onDelete(record.id)}
                    >
                        <Button type="text" danger icon={<DeleteOutlined />} aria-label={`Xóa ${record.fullName}`} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <Table<Customer>
            rowKey="id"
            columns={columns}
            dataSource={customers}
            loading={loading}
            pagination={false}
            bordered
            locale={{ emptyText: 'Chưa có user nào' }}
            scroll={{ x: 900 }}
        />
    );
};

export default React.memo(CustomerTable);
