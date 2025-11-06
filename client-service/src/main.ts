import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.setGlobalPrefix('api/client');
  app.enableCors();

  const port = process.env.PORT || 3002;
  await app.listen(port);

  console.log(`Client Service running on port ${port}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
}
bootstrap();
