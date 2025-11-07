import { api, type ApiResponse } from './api';
import type { Wallet } from '../types';

export interface ChargeWalletRequest {
  document: string;
  celular: string;
  amount: number;
}

export interface BalanceCheckRequest {
  document: string;
  celular: string;
}

export const WalletService = {
  async charge(chargeData: ChargeWalletRequest): Promise<ApiResponse<Wallet>> {
    const response = await api.post<ApiResponse<Wallet>>('/api/client/wallets/charge', chargeData);
    return response.data;
  },

  async checkBalance(balanceData: BalanceCheckRequest): Promise<ApiResponse<Wallet>> {
    const response = await api.get<ApiResponse<Wallet>>('/api/client/wallets/balance', {
      params: balanceData
    });
    return response.data;
  },
};