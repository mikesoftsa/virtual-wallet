import { Module } from '@nestjs/common';
import { WalletsController } from './wallets.controller';
import { WalletsService } from './wallets.service';
import { DatabaseClientService } from '../common/http/database-client.service';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [HttpModule, ConfigModule],
  controllers: [WalletsController],
  providers: [WalletsService, DatabaseClientService],
  exports: [WalletsService],
})
export class WalletsModule {}
