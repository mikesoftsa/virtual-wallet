import { useState } from 'react';
import { useApi } from './useApi';
import { PaymentService, type CreatePaymentRequest, type ConfirmPaymentRequest, type ConfirmPaymentResponse } from '../services/payments';
import { type PaymentSession } from '../types';

export const usePayments = () => {
  const [currentSession, setCurrentSession] = useState<PaymentSession | null>(null);
  const paymentApi = useApi<PaymentSession>();
  const confirmApi = useApi<ConfirmPaymentResponse>();

  const createPayment = async (paymentData: CreatePaymentRequest): Promise<PaymentSession | null> => {
    const result = await paymentApi.execute(async () => {
      const response = await PaymentService.createPayment(paymentData);
      return response.data as PaymentSession;
    });

    if (result) {
      setCurrentSession(result);
    }

    return result;
  };

  const confirmPayment = async (confirmData: ConfirmPaymentRequest) => {
    const result = await confirmApi.execute(() => PaymentService.confirmPayment(confirmData));

    if (result?.success) {
      setCurrentSession(null);
    }

    return result;
  };

  const clearSession = () => {
    setCurrentSession(null);
    paymentApi.reset();
    confirmApi.reset();
  };

  return {
    createPayment,
    confirmPayment,
    currentSession,
    clearSession,
    loading: paymentApi.loading || confirmApi.loading,
    error: paymentApi.error || confirmApi.error,
    reset: () => {
      paymentApi.reset();
      confirmApi.reset();
      setCurrentSession(null);
    },
  };
};