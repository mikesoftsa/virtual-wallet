import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { CustomersService } from './customers.service';
import { CustomersController } from './customers.controller';
import { DatabaseClientService } from '../common/http/database-client.service';

@Module({
  imports: [HttpModule, ConfigModule],
  providers: [CustomersService, DatabaseClientService],
  controllers: [CustomersController],
  exports: [CustomersService],
})
export class CustomersModule {}
