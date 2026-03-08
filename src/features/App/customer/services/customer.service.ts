import AxiosClient from '@/apis/AxiosClient';
import type { Customer, CustomerCreatePayload, CustomerUpdatePayload } from '../types';
import { getCachedCustomers } from './customer.storage';

const CUSTOMER_API_PATH = '/Employee';
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 12;

const readData = <T>(response: unknown): T | null => {
    const res = response as { data?: T } | T;

    if (res && typeof res === 'object' && 'data' in (res as object)) {
        return ((res as { data?: T }).data ?? null) as T | null;
    }

    return (res as T) ?? null;
};

type ApiCustomer = {
    code?: string;
    name?: string;
    phone?: string;
    dob?: string;
    email?: string;
    address?: string;
};

const sanitizeCustomer = (item: Partial<Customer>): Customer => {
    const apiItem = item as ApiCustomer & Partial<Customer>;
    const code = String(apiItem.code ?? apiItem.id ?? '');
    const fallbackId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    return {
        id: String(apiItem.id ?? (code || fallbackId)),
        code,
        fullName: String(apiItem.fullName ?? apiItem.name ?? ''),
        dob: String(apiItem.dob ?? ''),
        email: String(apiItem.email ?? ''),
        phone: String(apiItem.phone ?? ''),
        address: String(apiItem.address ?? ''),
    };
};

const toApiPayload = (payload: CustomerCreatePayload | CustomerUpdatePayload): ApiCustomer => {
    return {
        code: payload.code,
        name: payload.fullName,
        phone: payload.phone,
        dob: payload.dob,
        email: payload.email,
        address: payload.address,
    };
};

export type CustomerListParams = {
    page?: number;
    limit?: number;
};

export type CustomerListResult = {
    items: Customer[];
    total: number;
};

const toNumber = (value: unknown): number | null => {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string' && value.trim() && Number.isFinite(Number(value))) return Number(value);
    return null;
};

const getFallbackFromCache = (page: number, limit: number): CustomerListResult => {
    const cached = getCachedCustomers();
    const start = (page - 1) * limit;
    return {
        items: cached.slice(start, start + limit),
        total: cached.length,
    };
};

const normalizeListResult = (data: unknown): CustomerListResult | null => {
    if (Array.isArray(data)) {
        return {
            items: data.map((item) => sanitizeCustomer(item as Partial<Customer>)),
            total: data.length,
        };
    }

    if (!data || typeof data !== 'object') return null;

    const record = data as Record<string, unknown>;
    const paging =
        record.paging && typeof record.paging === 'object' ? (record.paging as Record<string, unknown>) : null;
    const possibleList =
        (Array.isArray(record.items) && record.items) ||
        (Array.isArray(record.data) && record.data) ||
        (Array.isArray(record.results) && record.results) ||
        (Array.isArray(record.customers) && record.customers) ||
        null;

    if (!possibleList) return null;

    const total =
        toNumber(paging?.totalItemCount) ??
        toNumber(record.total) ??
        toNumber(record.totalItems) ??
        toNumber(record.count) ??
        possibleList.length;

    return {
        items: possibleList.map((item) => sanitizeCustomer(item as Partial<Customer>)),
        total,
    };
};

const customerService = {
    async getCustomers(params: CustomerListParams = {}): Promise<CustomerListResult> {
        const page = params.page ?? DEFAULT_PAGE;
        const limit = params.limit ?? DEFAULT_LIMIT;

        try {
            const response = await AxiosClient.get(CUSTOMER_API_PATH, {
                params: { page, limit },
            });
            const normalized = normalizeListResult(response as unknown);
            if (normalized) return normalized;
            return getFallbackFromCache(page, limit);
        } catch {
            return getFallbackFromCache(page, limit);
        }
    },

    async createCustomer(payload: CustomerCreatePayload): Promise<Customer> {
        const response = await AxiosClient.post(CUSTOMER_API_PATH, toApiPayload(payload));
        const data = readData<Customer>(response);

        return sanitizeCustomer(data ?? payload);
    },

    async updateCustomer(id: string, payload: CustomerUpdatePayload): Promise<Customer> {
        const response = await AxiosClient.put(`${CUSTOMER_API_PATH}/${id}`, toApiPayload(payload));
        const data = readData<Customer>(response);

        return sanitizeCustomer(data ?? { id, ...payload });
    },

    async deleteCustomer(id: string): Promise<void> {
        await AxiosClient.delete(`${CUSTOMER_API_PATH}/${id}`);
    },
};

export default customerService;
