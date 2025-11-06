import { useState } from 'react';
import { CustomerService } from '../services/customers';
import { useApi } from './useApi';
import type { Customer, CreateCustomerRequest } from '../types';

export const useCustomers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const customerApi = useApi<Customer>();

  const createCustomer = async (customerData: CreateCustomerRequest): Promise<Customer | null> => {
    const result = await customerApi.execute(async () => {
      const response = await CustomerService.create(customerData);
      return response.data as Customer;
    });

    if (result) {
      setCustomers(prev => [...prev, result]);
    }

    return result;
  };

  const findCustomerByDocument = async (document: string): Promise<Customer | null> => {
    return await customerApi.execute(async () => {
      const response = await CustomerService.findByDocument(document);
      return response.data as Customer;
    });
  };

  return {
    customers,
    createCustomer,
    findCustomerByDocument,
    loading: customerApi.loading,
    error: customerApi.error,
    reset: customerApi.reset,
  };
};