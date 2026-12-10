import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ // Enable global (for all incoming requests - since it is on main.ts) validation for all incoming requests
    whitelist: true, // Strip properties that do not have any decorators in the DTO
    forbidNonWhitelisted: true, // Throw an error if non-whitelisted properties are present
    transform: true // Automatically transform payloads to be objects typed according to their DTO classes
  }));
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
