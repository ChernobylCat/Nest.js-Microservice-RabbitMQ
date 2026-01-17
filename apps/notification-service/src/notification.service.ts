import { CreateNotificationDto } from '@app/common/dto/create-notification.dto';
import { Notification } from '@app/common/entities/notification.entity';
import { User } from '@app/common/entities/user.entity';
import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class NotificationServiceService {
    constructor(
        @InjectRepository(Notification)
        private readonly notificationRepo: Repository<Notification>,

        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async createLog(createNotificationDto: CreateNotificationDto) {
        const user = await this.findUser(createNotificationDto.userId)

        const notification = await this.notificationRepo.create({
            message: createNotificationDto.msg,
            user
        })

        try {
            await this.notificationRepo.save(notification);
        } catch (err) {
            throw new RpcException('Failed to save notification');
        }
    }

    async findUser(id: number) {
        const user = await this.userRepository.findOne({ where: { id } })

        if (!user) {
            throw new RpcException(`User with ID: #${id} is not found.`)
        }

        return user
    }
}
