import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './DTO/orders.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

@Post()
addOrder(@Body() order: CreateOrderDto){
  const {id, products} = order
  return this.ordersService.addOrder(id, products)
}

@Get(':id')
getOrder(@Param('id') id: string){
  return this.ordersService.getOrder(id)
}


}
