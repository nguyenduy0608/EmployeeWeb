import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Notification } from '@/utils';
import { CUSTOMER_QUERY_KEY } from '../constants/queryKeys';
import customerService from '../services/customer.service';
import {
    addPendingCustomerAction,
    getCachedCustomers,
    removePendingCustomerAction,
    setCachedCustomers,
} from '../services/customer.storage';
import type { Customer, CustomerCreatePayload, CustomerFormValues, CustomerUpdatePayload } from '../types';

type MutationOptions = {
    skipQueue?: boolean;
    queueId?: string;
};

const generateLocalId = () => `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const useCustomerMutations = () => {
    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: customerService.createCustomer,
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: CustomerUpdatePayload }) =>
            customerService.updateCustomer(id, payload),
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => customerService.deleteCustomer(id),
    });

    const getCurrentCustomers = (): Customer[] => {
        return queryClient.getQueryData<Customer[]>(CUSTOMER_QUERY_KEY) ?? getCachedCustomers();
    };

    const setCustomers = (nextCustomers: Customer[]) => {
        queryClient.setQueryData(CUSTOMER_QUERY_KEY, nextCustomers);
        setCachedCustomers(nextCustomers);
    };

    const createCustomer = async (values: CustomerFormValues, options?: MutationOptions) => {
        const optimisticId = generateLocalId();
        const payload: CustomerCreatePayload = { id: optimisticId, ...values };
        const queueId = options?.skipQueue ? options?.queueId : addPendingCustomerAction({ type: 'create', payload });

        const before = getCurrentCustomers();
        setCustomers([...before, payload]);

        try {
            const saved = await createMutation.mutateAsync(payload);
            const afterSave = getCurrentCustomers().map((item) => (item.id === optimisticId ? saved : item));
            setCustomers(afterSave);
            if (queueId) removePendingCustomerAction(queueId);
            if (!options?.skipQueue) Notification('success', 'Thêm nhân viên thành công');
        } catch {}
    };

    const updateCustomer = async (id: string, values: CustomerFormValues, options?: MutationOptions) => {
        const payload: CustomerUpdatePayload = { ...values };
        const queueId = options?.skipQueue
            ? options?.queueId
            : addPendingCustomerAction({
                  type: 'update',
                  payload: { id, data: payload },
              });

        const before = getCurrentCustomers();
        setCustomers(before.map((item) => (item.id === id ? { ...item, ...payload } : item)));

        try {
            const saved = await updateMutation.mutateAsync({ id, payload });
            const afterSave = getCurrentCustomers().map((item) => (item.id === id ? saved : item));
            setCustomers(afterSave);
            if (queueId) removePendingCustomerAction(queueId);
            if (!options?.skipQueue) Notification('success', 'Cập nhật nhân viên thành công');
        } catch {
            // Keep queued action for retry on next app open.
        }
    };

    const deleteCustomer = async (id: string, options?: MutationOptions) => {
        const queueId = options?.skipQueue
            ? options?.queueId
            : addPendingCustomerAction({
                  type: 'delete',
                  payload: { id },
              });

        const before = getCurrentCustomers();
        setCustomers(before.filter((item) => item.id !== id));

        try {
            await deleteMutation.mutateAsync(id);
            if (queueId) removePendingCustomerAction(queueId);
            if (!options?.skipQueue) Notification('success', 'Xóa nhân viên thành công');
        } catch {
            // Keep queued action for retry on next app open.
        }
    };

    return {
        createCustomer,
        updateCustomer,
        deleteCustomer,
        isMutating: createMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
    };
};
