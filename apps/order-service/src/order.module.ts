import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler'
import { TypeOrmConfigService } from '@app/common/database/main';
import { ConfigModule } from '@nestjs/config';
import { User } from '@app/common/entities/user.entity';
import { Order } from '@app/common/entities/order.entity';
import { Inventory } from '@app/common/entities/inventory.entity';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { OrderService } from './order.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 10,
        },
      ],
    }),
    ClientsModule.register([{
      name: "INVENTORY_SERVICE",
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URL ?? 'amqp://admin:admin@rabbitmq:5672'],
        queue: 'inventory_queue',
        queueOptions: { durable: false },
      }
    }]),
    TypeOrmModule.forFeature([User, Order, Inventory]),
    TypeOrmModule.forRootAsync({ useClass: TypeOrmConfigService }),
  ],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderServiceModule { }
