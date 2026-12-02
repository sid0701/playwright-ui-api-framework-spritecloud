export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const DEFAULT_CUSTOMER: Customer = {
  firstName: 'Test',
  lastName: 'Simons',
  postalCode: '2564 LR',
};

export function buildCustomer(overrides: Partial<Customer> = {}): Customer {
  return { ...DEFAULT_CUSTOMER, ...overrides };
}
