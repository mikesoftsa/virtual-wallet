import { useApi } from './useApi';
import { WalletService, type ChargeWalletRequest} from '../services/wallets';
import type { Wallet } from '../types';

export const useWallets = () => {
  const walletApi = useApi<Wallet>();

  const chargeWallet = async (chargeData: ChargeWalletRequest) => {
    return await walletApi.execute(async () => {
      const response = await WalletService.charge(chargeData);
      return response.data as Wallet;
    });
  };

  return {
    chargeWallet,
    wallet: walletApi.data,
    loading: walletApi.loading,
    error: walletApi.error,
    reset: walletApi.reset,
  };
};