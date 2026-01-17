import { NestFactory } from '@nestjs/core';
import { InventoryServiceModule } from './inventory.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(InventoryServiceModule, {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL ?? 'amqp://admin:admin@rabbitmq:5672'],
      queue: 'inventory_queue',
      queueOptions: {
        durable: false
      },
    },
  });

  await app.listen().then(() => console.log("Inventory Service is Running"));
}
bootstrap();
