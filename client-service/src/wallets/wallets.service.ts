import { Injectable } from '@nestjs/common';
import { DatabaseClientService } from '../common/http/database-client.service';
import { ChargeWalletDto } from './dtos/charge-wallet.dto';
import { ApiResponse } from '../common/interfaces/api-response.interface';
import { BalanceCheckDto } from './dtos/balance-check.dto';

@Injectable()
export class WalletsService {
  constructor(private readonly databaseClient: DatabaseClientService) {}

  async charge(chargeWalletDto: ChargeWalletDto): Promise<ApiResponse<any>> {
    return this.databaseClient.post<any>('/wallets/charge', chargeWalletDto);
  }

  async checkBalance(
    balanceCheckDto: BalanceCheckDto,
  ): Promise<ApiResponse<any>> {
    return this.databaseClient.get<any>(
      `/wallets/balance?document=${balanceCheckDto.document}&celular=${balanceCheckDto.celular}`,
    );
  }
}
