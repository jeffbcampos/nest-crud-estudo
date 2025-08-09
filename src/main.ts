import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import dataSource from 'typeorm/data-source';

async function bootstrap() {
  await dataSource.initialize();  
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());  
  await app.listen(process.env.PORT ?? 3000);  
}
bootstrap();
