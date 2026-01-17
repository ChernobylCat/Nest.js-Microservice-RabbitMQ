import { CreateOrderDto } from '@app/common/dto/create-order.dto';
import { Inventory } from '@app/common/entities/inventory.entity';
import { User } from '@app/common/entities/user.entity';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory)
    private readonly inventoryRepository: Repository<Inventory>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @Inject('NOTIFICATION_SERVICE')
    private readonly notificationClient: ClientProxy
  ) { }

  async createOrder(createOrderDto: CreateOrderDto) {
    const item = await this.findInventory(createOrderDto.itemId)
    const user = await this.findUser(createOrderDto.userId)

    if (item.quantity < createOrderDto.quantity) {
      throw new RpcException(`Not enough stock for item #${item.id}`);
    }

    item.quantity = item.quantity - createOrderDto.quantity

    try {
      await this.inventoryRepository.save(item);
      this.notificationClient.emit("inventory.updated", {
        userId: user.id,
        msg: `Order successfully processed for ${user.username}.`
      });
    } catch (err) {
      this.notificationClient.emit("inventory.failed", err.message);
      throw new RpcException('Failed to update inventory');
    }

    return `Appreciate the order! You just made our day 🌟`
  }

  async findInventory(id: number) {
    const item = await this.inventoryRepository.findOne({
      where: {
        id
      }
    })

    if (!item) {
      throw new NotFoundException(`Inventory item with ID: #${id} is not found.`)
    }

    return item
  }

  async findUser(id: number) {
    const user = await this.userRepository.findOne({
      where: {
        id
      },
    })

    if (!user) {
      throw new NotFoundException(`User with ID: #${id} is not found.`)
    }

    return user
  }

}
