import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './DTO/orders.dto';
import { AuthGuard } from '../auth/guards/auth.guards';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

@Post()
@UseGuards(AuthGuard)
addOrder(@Body() order: CreateOrderDto){
  const {id, products} = order
  return this.ordersService.addOrder(id, products)
}

@Get(':id')
@UseGuards(AuthGuard)
getOrder(@Param('id') id: string){
  return this.ordersService.getOrder(id)
}

@Get()
getAllOrders(){
  return this.ordersService.getAllOrders()
}


}
