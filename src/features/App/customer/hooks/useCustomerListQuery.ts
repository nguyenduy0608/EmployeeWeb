import { useQuery } from '@tanstack/react-query';
import { CUSTOMER_QUERY_KEY } from '../constants/queryKeys';
import customerService from '../services/customer.service';
import { getCachedCustomers, setCachedCustomers } from '../services/customer.storage';

type UseCustomerListQueryParams = {
    page: number;
    limit: number;
};

const getInitialData = (page: number, limit: number) => {
    const cached = getCachedCustomers();
    const start = (page - 1) * limit;
    return {
        items: cached.slice(start, start + limit),
        total: cached.length,
    };
};

export const useCustomerListQuery = ({ page, limit }: UseCustomerListQueryParams) => {
    return useQuery({
        queryKey: [...CUSTOMER_QUERY_KEY, page, limit],
        queryFn: async () => {
            const result = await customerService.getCustomers({ page, limit });
            console.log('🚀 ~ useCustomerListQuery ~ result:', result);
            setCachedCustomers(result.items);
            return result;
        },
        initialData: getInitialData(page, limit),
        placeholderData: (previousData) => previousData,
        staleTime: 0,
    });
};
