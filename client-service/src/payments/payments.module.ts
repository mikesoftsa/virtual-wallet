import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { DatabaseClientService } from '../common/http/database-client.service';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [HttpModule, ConfigModule],
  controllers: [PaymentsController],
  providers: [PaymentsService, DatabaseClientService],
  exports: [PaymentsService],
})
export class PaymentsModule {}
