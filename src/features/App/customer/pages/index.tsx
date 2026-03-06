import React from 'react';
import CustomerFormModal from '../components/CustomerFormModal';
import CustomerTable from '../components/CustomerTable';
import CustomerToolbar from '../components/CustomerToolbar';
import { useCustomerListQuery } from '../hooks/useCustomerListQuery';
import { useCustomerMutations } from '../hooks/useCustomerMutations';
import { useCustomerPendingSync } from '../hooks/useCustomerPendingSync';
import type { Customer, CustomerFormValues } from '../types';

const CustomerPage = () => {
    const [isModalVisible, setIsModalVisible] = React.useState(false);
    const [editingCustomer, setEditingCustomer] = React.useState<Customer | null>(null);

    const { data: customers = [], isFetching } = useCustomerListQuery();
    const mutations = useCustomerMutations();

    useCustomerPendingSync(mutations);

    const handleOpenCreateModal = () => {
        setEditingCustomer(null);
        setIsModalVisible(true);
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

        handleCloseModal();
    };

    const handleDelete = async (id: string) => {
        await mutations.deleteCustomer(id);
    };

    return (
        <div className="gx-p-4">
            <CustomerToolbar onAdd={handleOpenCreateModal} />

            <CustomerTable
                customers={customers}
                loading={isFetching}
                onEdit={handleOpenEditModal}
                onDelete={handleDelete}
            />

            <CustomerFormModal
                visible={isModalVisible}
                customer={editingCustomer}
                onCancel={handleCloseModal}
                onSubmit={handleSubmit}
                submitting={mutations.isMutating}
            />
        </div>
    );
};

export default CustomerPage;
