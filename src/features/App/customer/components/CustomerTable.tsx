import DeleteOutlined from '@ant-design/icons/DeleteOutlined';
import EditOutlined from '@ant-design/icons/EditOutlined';
import { Button, Popconfirm, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/lib/table';
import moment from 'moment';
import React from 'react';
import type { Customer } from '../types';

type Props = {
    customers: Customer[];
    loading?: boolean;
    currentPage: number;
    pageSize: number;
    onEdit: (customer: Customer) => void;
    onDelete: (id: string) => void;
};

const boldTitle = (title: string) => <strong>{title}</strong>;

const CustomerTable = ({ customers, loading, currentPage, pageSize, onEdit, onDelete }: Props) => {
    const columns: ColumnsType<Customer> = [
        {
            title: boldTitle('STT'),
            key: 'stt',
            width: 70,
            align: 'center',
            render: (_, __, index) => (currentPage - 1) * pageSize + index + 1,
        },
        {
            title: boldTitle('Mã'),
            dataIndex: 'code',
            key: 'code',
            align: 'center',
            width: 120,
        },
        {
            title: boldTitle('Họ tên'),
            dataIndex: 'fullName',
            key: 'fullName',
        },
        {
            title: boldTitle('Ngày sinh'),
            dataIndex: 'dob',
            key: 'dob',
            align: 'center',
            render: (item) => moment(item).format('DD/MM/YYYY'),
        },
        {
            title: boldTitle('Email'),
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: boldTitle('Điện thoại'),
            dataIndex: 'phone',
            key: 'phone',
            align: 'center',
        },
        {
            title: boldTitle('Địa chỉ'),
            dataIndex: 'address',
            key: 'address',
        },
        {
            title: boldTitle('Thao tác'),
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
                        title="Bạn có chắc muốn xóa khách hàng này?"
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
            locale={{ emptyText: 'Chưa có khách hàng nào' }}
            scroll={{ x: 1000 }}
        />
    );
};

export default React.memo(CustomerTable);
