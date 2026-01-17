import { NestFactory } from '@nestjs/core';
import { OrderServiceModule } from './order.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(OrderServiceModule);

  app.use(helmet());
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
    transformOptions: {
      enableImplicitConversion: true
    }
  }))

  await app.listen(process.env.port ?? 3000, () => console.log("Order Service is Running"));
}
bootstrap();
