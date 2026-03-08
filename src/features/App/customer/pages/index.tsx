import React from 'react';
import { Pagination, Spin } from 'antd';
import CustomerFormModal from '../components/CustomerFormModal';
import CustomerTable from '../components/CustomerTable';
import CustomerToolbar from '../components/CustomerToolbar';
import { useCustomerListQuery } from '../hooks/useCustomerListQuery';
import { useCustomerMutations } from '../hooks/useCustomerMutations';
import { useCustomerPendingSync } from '../hooks/useCustomerPendingSync';
import type { Customer, CustomerFormValues } from '../types';

const PAGE_SIZE = 12;

const CustomerPage = () => {
    const [isModalVisible, setIsModalVisible] = React.useState(false);
    const [editingCustomer, setEditingCustomer] = React.useState<Customer | null>(null);
    const [currentPage, setCurrentPage] = React.useState(1);
    console.log('🚀 ~ CustomerPage ~ currentPage:', currentPage);

    const { data, isFetching, refetch } = useCustomerListQuery({ page: currentPage, limit: PAGE_SIZE });
    const mutations = useCustomerMutations();
    const customers = data?.items ?? [];
    const total = data?.total ?? 0;

    useCustomerPendingSync(mutations);

    const handleOpenCreateModal = () => {
        setIsModalVisible(true);
        setEditingCustomer(null);
    };

    const handleOpenEditModal = (customer: Customer) => {
        setEditingCustomer(customer);
        setIsModalVisible(true);
    };

    const handleCloseModal = () => {
        setIsModalVisible(false);
        setEditingCustomer(null);
    };

    const handleSubmit = async (values: CustomerFormValues, customerId?: string) => {
        if (customerId) {
            await mutations.updateCustomer(customerId, values);
        } else {
            await mutations.createCustomer(values);
        }
        await refetch();

        handleCloseModal();
    };

    const handleDelete = async (id: string) => {
        await mutations.deleteCustomer(id);
        await refetch();
    };

    return (
        <Spin spinning={isFetching} tip="Đang tải">
            <div className="gx-p-4">
                <CustomerToolbar onAdd={handleOpenCreateModal} />
                <div style={{ marginBottom: 8 }}>
                    Tổng: <strong>{total}</strong>
                </div>
                <CustomerTable
                    customers={customers}
                    loading={isFetching}
                    currentPage={currentPage}
                    pageSize={PAGE_SIZE}
                    onEdit={handleOpenEditModal}
                    onDelete={handleDelete}
                />
                <div className="gx-d-flex gx-justify-content-end gx-mt-3">
                    <Pagination
                        current={currentPage}
                        pageSize={PAGE_SIZE}
                        total={total}
                        showSizeChanger={false}
                        onChange={(page) => setCurrentPage(page)}
                    />
                </div>

                <CustomerFormModal
                    visible={isModalVisible}
                    customer={editingCustomer}
                    onCancel={handleCloseModal}
                    onSubmit={handleSubmit}
                    submitting={mutations.isMutating}
                />
            </div>
        </Spin>
    );
};

export default CustomerPage;
