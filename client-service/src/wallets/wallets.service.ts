import { Injectable } from '@nestjs/common';
import { DatabaseClientService } from '../common/http/database-client.service';
import { ChargeWalletDto } from './dtos/charge-wallet.dto';
import { ApiResponse } from '../common/interfaces/api-response.interface';

@Injectable()
export class WalletsService {
  constructor(private readonly databaseClient: DatabaseClientService) {}

  async charge(chargeWalletDto: ChargeWalletDto): Promise<ApiResponse<any>> {
    return this.databaseClient.post<any>('/wallets/charge', chargeWalletDto);
  }
}
