import { api, type ApiResponse } from './api';
import type { PaymentSession } from '../types';

export interface CreatePaymentRequest {
  document: string;
  celular: string;
  amount: number;
}

export interface ConfirmPaymentRequest {
  sessionId: string;
  token: string;
}

export interface ConfirmPaymentResponse {
  success: boolean;
  message: string;
  data?: {
    sessionId: string;
    amount: number;
    newBalance: number;
    confirmedAt: string;
  };
  timestamp: string;
}

export const PaymentService = {
  async createPayment(paymentData: CreatePaymentRequest): Promise<ApiResponse<PaymentSession>> {
    const response = await api.post<ApiResponse<PaymentSession>>('/api/client/payments/create', paymentData);
    return response.data;
  },

  async confirmPayment(confirmData: ConfirmPaymentRequest): Promise<ConfirmPaymentResponse> {
    const response = await api.post<ConfirmPaymentResponse>('/api/client/payments/confirm', confirmData);
    return response.data;
  },
};