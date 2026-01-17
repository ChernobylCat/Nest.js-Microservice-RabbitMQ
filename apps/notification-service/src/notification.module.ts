import { Module } from '@nestjs/common';
import { NotificationServiceController } from './notification.controller';
import { NotificationServiceService } from './notification.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmConfigService } from '@app/common/database/main';
import { Notification } from '@app/common/entities/notification.entity';
import { User } from '@app/common/entities/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    TypeOrmModule.forFeature([Notification, User]),
    TypeOrmModule.forRootAsync({ useClass: TypeOrmConfigService }),
  ],
  controllers: [NotificationServiceController],
  providers: [NotificationServiceService],
})
export class NotificationServiceModule { }
