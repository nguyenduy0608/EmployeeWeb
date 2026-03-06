import type { Customer, PendingCustomerAction } from '../types';

const CUSTOMER_LIST_STORAGE_KEY = 'customer_users_cache_v1';
const CUSTOMER_PENDING_STORAGE_KEY = 'customer_pending_actions_v1';

const defaultCustomers: Customer[] = [];

const canUseStorage = () => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

export const getCachedCustomers = (): Customer[] => {
    if (!canUseStorage()) return defaultCustomers;

    try {
        const raw = window.localStorage.getItem(CUSTOMER_LIST_STORAGE_KEY);
        if (!raw) {
            return defaultCustomers;
        }

        const parsed = JSON.parse(raw) as Customer[];
        return Array.isArray(parsed) ? parsed : defaultCustomers;
    } catch {
        return defaultCustomers;
    }
};

export const setCachedCustomers = (customers: Customer[]) => {
    if (!canUseStorage()) return;
    window.localStorage.setItem(CUSTOMER_LIST_STORAGE_KEY, JSON.stringify(customers));
};

export const getPendingCustomerActions = (): PendingCustomerAction[] => {
    if (!canUseStorage()) return [];

    try {
        const raw = window.localStorage.getItem(CUSTOMER_PENDING_STORAGE_KEY);
        if (!raw) return [];

        const parsed = JSON.parse(raw) as PendingCustomerAction[];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const setPendingCustomerActions = (actions: PendingCustomerAction[]) => {
    if (!canUseStorage()) return;
    window.localStorage.setItem(CUSTOMER_PENDING_STORAGE_KEY, JSON.stringify(actions));
};

export const addPendingCustomerAction = (
    action: Omit<PendingCustomerAction, 'id' | 'createdAt'>,
): PendingCustomerAction['id'] => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const nextAction = {
        ...action,
        id,
        createdAt: Date.now(),
    } as PendingCustomerAction;

    const current = getPendingCustomerActions();
    setPendingCustomerActions([...current, nextAction]);

    return id;
};

export const removePendingCustomerAction = (actionId: string) => {
    const current = getPendingCustomerActions();
    setPendingCustomerActions(current.filter((item) => item.id !== actionId));
};
