import { NestFactory } from '@nestjs/core';
import { NotificationServiceModule } from './notification.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(NotificationServiceModule, {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL ?? 'amqp://admin:admin@rabbitmq:5672'],
      queue: 'notification_queue',
      queueOptions: {
        durable: false
      },
    },
  });

  await app.listen().then(() => console.log("Notification Service is Running"));
}
bootstrap();
