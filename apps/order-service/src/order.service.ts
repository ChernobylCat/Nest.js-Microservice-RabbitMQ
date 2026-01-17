import { CreateOrderDto } from '@app/common/dto/create-order.dto';
import { Inventory } from '@app/common/entities/inventory.entity';
import { Order } from '@app/common/entities/order.entity';
import { User } from '@app/common/entities/user.entity';
import { BadRequestException, Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { firstValueFrom } from 'rxjs';
import { Repository } from 'typeorm';

@Injectable()
export class OrderService {
    constructor(
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,

        @InjectRepository(User)
        private readonly userRepository: Repository<User>,

        @InjectRepository(Inventory)
        private readonly inventoryRepository: Repository<Inventory>,

        @Inject('INVENTORY_SERVICE')
        private readonly inventoryClient: ClientProxy
    ) { }

    async createOrder(createOrderDto: CreateOrderDto) {
        const user = await this.findUser(createOrderDto.userId)
        const order = this.orderRepository.create({
            inventory_id: createOrderDto.itemId,
            quantity: createOrderDto.quantity,
            user
        })

        try {
            await this.orderRepository.save(order);
        } catch (err) {
            throw new InternalServerErrorException('Failed to save Order');
        }

        // return this.inventoryClient.send('order.created', createOrderDto)
        return await firstValueFrom(
            this.inventoryClient.send('order.created', createOrderDto),
        );
    }

    async findInventory(id: number) {
        const item = await this.inventoryRepository.findOne({ where: { id } })

        if (!item) {
            throw new BadRequestException(`Inventory item with ID: #${id} is not found.`)
        }

        return item
    }

    async findUser(id: number) {
        const user = await this.userRepository.findOne({ where: { id } })

        if (!user) {
            throw new BadRequestException(`User with ID: #${id} is not found.`)
        }

        return user
    }
}
