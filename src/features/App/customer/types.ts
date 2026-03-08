export type Customer = {
    id: string;
    code: string;
    fullName: string;
    dob: string;
    email: string;
    phone: string;
    address: string;
};

export type CustomerFormValues = Omit<Customer, 'id'>;

export type CustomerCreatePayload = CustomerFormValues & {
    id: string;
};

export type CustomerUpdatePayload = CustomerFormValues;

export type PendingCustomerAction =
    | {
          id: string;
          type: 'create';
          payload: CustomerCreatePayload;
          createdAt: number;
      }
    | {
          id: string;
          type: 'update';
          payload: { id: string; data: CustomerUpdatePayload };
          createdAt: number;
      }
    | {
          id: string;
          type: 'delete';
          payload: { id: string };
          createdAt: number;
      };
