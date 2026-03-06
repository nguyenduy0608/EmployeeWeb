import { useQuery } from '@tanstack/react-query';
import { CUSTOMER_QUERY_KEY } from '../constants/queryKeys';
import customerService from '../services/customer.service';
import { getCachedCustomers, setCachedCustomers } from '../services/customer.storage';

export const useCustomerListQuery = () => {
    return useQuery({
        queryKey: CUSTOMER_QUERY_KEY,
        queryFn: async () => {
            const users = await customerService.getCustomers();
            setCachedCustomers(users);
            return users;
        },
        initialData: getCachedCustomers(),
        staleTime: 30_000,
    });
};
