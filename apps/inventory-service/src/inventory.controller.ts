import { Controller } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import { CreateOrderDto } from '@app/common/dto/create-order.dto';

@Controller()
export class InventoryController {
  constructor(
    private readonly inventoryService: InventoryService
  ) { }

  @MessagePattern('order.created')
  async createOrder(@Payload() createOrderDto: CreateOrderDto) {
    try {
      return await this.inventoryService.createOrder(createOrderDto);
    } catch (error) {
      throw new RpcException(error.message);
    }
  }
}
