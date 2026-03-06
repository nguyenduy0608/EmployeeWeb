import AxiosClient from '@/apis/AxiosClient';
import type { Customer, CustomerCreatePayload, CustomerUpdatePayload } from '../types';
import { getCachedCustomers } from './customer.storage';

const CUSTOMER_API_PATH = '/customers';

const readData = <T>(response: unknown): T | null => {
    const res = response as { data?: T } | T;

    if (res && typeof res === 'object' && 'data' in (res as object)) {
        return ((res as { data?: T }).data ?? null) as T | null;
    }

    return (res as T) ?? null;
};

const sanitizeCustomer = (item: Partial<Customer>): Customer => {
    return {
        id: String(item.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`),
        fullName: String(item.fullName ?? ''),
        dob: String(item.dob ?? ''),
        email: String(item.email ?? ''),
        phone: String(item.phone ?? ''),
        address: String(item.address ?? ''),
    };
};

const customerService = {
    async getCustomers(): Promise<Customer[]> {
        try {
            const response = await AxiosClient.get(CUSTOMER_API_PATH);
            const data = readData<Customer[] | { items?: Customer[] }>(response);

            if (Array.isArray(data)) {
                return data.map(sanitizeCustomer);
            }

            if (data && typeof data === 'object' && Array.isArray(data.items)) {
                return data.items.map(sanitizeCustomer);
            }

            return getCachedCustomers();
        } catch {
            return getCachedCustomers();
        }
    },

    async createCustomer(payload: CustomerCreatePayload): Promise<Customer> {
        const response = await AxiosClient.post(CUSTOMER_API_PATH, payload);
        const data = readData<Customer>(response);

        return sanitizeCustomer(data ?? payload);
    },

    async updateCustomer(id: string, payload: CustomerUpdatePayload): Promise<Customer> {
        const response = await AxiosClient.put(`${CUSTOMER_API_PATH}/${id}`, payload);
        const data = readData<Customer>(response);

        return sanitizeCustomer(data ?? { id, ...payload });
    },

    async deleteCustomer(id: string): Promise<void> {
        await AxiosClient.delete(`${CUSTOMER_API_PATH}/${id}`);
    },
};

export default customerService;
