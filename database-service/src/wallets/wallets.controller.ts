import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { ChargeWalletDto } from './dtos/charge-wallet.dto';

@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @Post('charge')
  @HttpCode(HttpStatus.OK)
  async charge(@Body() chargeWalletDto: ChargeWalletDto) {
    const wallet = await this.walletsService.chargeWallet(chargeWalletDto);

    return {
      success: true,
      message: 'Billetera recargada exitosamente',
      data: {
        customerId: wallet.customerId,
        balance: wallet.balance,
        updatedAt: wallet.updatedAt,
      },
      timestamp: new Date().toISOString(),
    };
  }
}
