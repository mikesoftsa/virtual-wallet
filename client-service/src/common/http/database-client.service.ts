import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { ApiResponse } from '../interfaces/api-response.interface';
import { AxiosError } from 'axios';

@Injectable()
export class DatabaseClientService {
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get(
      'DATABASE_SERVICE_URL',
      'http://database-service:3001',
    );
  }

  async post<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<ApiResponse<T>>(
          `${this.baseUrl}/api/db${endpoint}`,
          data,
        ),
      );

      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new HttpException(
          (error.response.data as { message?: string })?.message ||
            'Error al comunicarse con el servicio de base de datos',
          error.response.status || HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      throw new HttpException(
        'Servicio de base de datos no disponible',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<ApiResponse<T>>(
          `${this.baseUrl}/api/db${endpoint}`,
        ),
      );

      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new HttpException(
          (error.response.data as { message?: string })?.message ||
            'Error al comunicarse con el servicio de base de datos',
          error.response.status || HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      throw new HttpException(
        'Servicio de base de datos no disponible',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }
}
