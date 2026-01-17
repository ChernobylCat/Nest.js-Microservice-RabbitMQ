import { Module } from '@nestjs/common';
import { InventoryController } from './inventory.controller';
import { InventoryService } from './inventory.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmConfigService } from '@app/common/database/main';
import { Inventory } from '@app/common/entities/inventory.entity';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { User } from '@app/common/entities/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    ClientsModule.register([{
      name: "NOTIFICATION_SERVICE",
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URL ?? 'amqp://admin:admin@rabbitmq:5672'],
        queue: 'notification_queue',
        queueOptions: { durable: false },
      }
    }]),
    TypeOrmModule.forFeature([Inventory, User]),
    TypeOrmModule.forRootAsync({ useClass: TypeOrmConfigService }),
  ],
  controllers: [InventoryController],
  providers: [InventoryService],
})
export class InventoryServiceModule { }
