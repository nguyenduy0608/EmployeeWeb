import React from 'react';
import { getPendingCustomerActions } from '../services/customer.storage';
import { useCustomerMutations } from './useCustomerMutations';

type CustomerMutations = ReturnType<typeof useCustomerMutations>;

export const useCustomerPendingSync = (mutations: CustomerMutations) => {
    const syncedRef = React.useRef(false);

    React.useEffect(() => {
        if (syncedRef.current) return;
        syncedRef.current = true;

        const run = async () => {
            const actions = getPendingCustomerActions().sort((a, b) => a.createdAt - b.createdAt);

            for (const action of actions) {
                if (action.type === 'create') {
                    const { id: _id, ...values } = action.payload;
                    await mutations.createCustomer(values, { skipQueue: true, queueId: action.id });
                }

                if (action.type === 'update') {
                    await mutations.updateCustomer(action.payload.id, action.payload.data, {
                        skipQueue: true,
                        queueId: action.id,
                    });
                }

                if (action.type === 'delete') {
                    await mutations.deleteCustomer(action.payload.id, { skipQueue: true, queueId: action.id });
                }
            }
        };

        run();
    }, [mutations]);
};
