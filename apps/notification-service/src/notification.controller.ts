import { Controller } from '@nestjs/common';
import { NotificationServiceService } from './notification.service';
import { EventPattern, Payload, RpcException } from '@nestjs/microservices';
import { CreateNotificationDto } from '@app/common/dto/create-notification.dto';

@Controller()
export class NotificationServiceController {
  constructor(private readonly notificationServiceService: NotificationServiceService) { }

  @EventPattern('inventory.updated')
  async logSuccessOrder(@Payload() createNotificationDto: CreateNotificationDto) {
    try {
      await this.notificationServiceService.createLog(createNotificationDto);
      console.log(createNotificationDto.msg)
    } catch (error) {
      console.error('Failed to log success order:', error.message);
    }
  }

  @EventPattern('inventory.failed')
  async logFailedOrder(@Payload() createNotificationDto: CreateNotificationDto) {
    try {
      await this.notificationServiceService.createLog(createNotificationDto);
      console.log(createNotificationDto.msg)
    } catch (error) {
      console.error('Failed to log failed order:', error.message);
    }
  }
}
