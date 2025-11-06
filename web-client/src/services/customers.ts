import { api, type ApiResponse } from './api';
import type { Customer, CreateCustomerRequest } from '../types';

export const CustomerService = {
  async create(customerData: CreateCustomerRequest): Promise<ApiResponse<Customer>> {
    const response = await api.post<ApiResponse<Customer>>('/api/client/customers', customerData);
    return response.data;
  },

  async findByDocument(document: string): Promise<ApiResponse<Customer>> {
    const response = await api.get<ApiResponse<Customer>>(`/api/client/customers/document/${document}`);
    return response.data;
  },
};