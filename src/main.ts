import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe({
  whitelist: true, // remove campos extras que não estão no DTO
  transform: true, // transforma os tipos automaticamente
}));
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
