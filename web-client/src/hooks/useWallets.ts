import { useApi } from './useApi';
import { WalletService, type BalanceCheckRequest, type ChargeWalletRequest} from '../services/wallets';
import type { Wallet } from '../types';

export const useWallets = () => {
  const walletApi = useApi<Wallet>();

  const chargeWallet = async (chargeData: ChargeWalletRequest) => {
    return await walletApi.execute(async () => {
      const response = await WalletService.charge(chargeData);
      return response.data as Wallet;
    });
  };

  const checkBalance = async (balanceData: BalanceCheckRequest) => {
    return await walletApi.execute(async () => {
      const response = await WalletService.checkBalance(balanceData);
      return response.data as Wallet;
    });
  };

  return {
    chargeWallet,
    checkBalance,
    wallet: walletApi.data,
    loading: walletApi.loading,
    error: walletApi.error,
    reset: walletApi.reset,
  };
};