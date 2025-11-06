import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { ChargeWalletDto } from './dtos/charge-wallet.dto';
import { ApiResponse } from '../common/interfaces/api-response.interface';

@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @Post('charge')
  @HttpCode(HttpStatus.OK)
  async charge(
    @Body() chargeWalletDto: ChargeWalletDto,
  ): Promise<ApiResponse<any>> {
    return this.walletsService.charge(chargeWalletDto);
  }
}
