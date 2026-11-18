import { Body, Controller, Get, Param, Post, Req, UseGuards, ForbiddenException, ParseUUIDPipe } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './DTO/orders.dto';
import { AuthGuard } from '../auth/guards/auth.guards';
@Controller('orders')
@UseGuards(AuthGuard)
export class OrdersController {
 constructor(private readonly service:OrdersService) {}
 @Post() addOrder(@Body() order:CreateOrderDto,@Req() req:any){
  if (!req.user.isAdmin && order.id !== req.user.sub) throw new ForbiddenException('No puedes crear pedidos para otro usuario');
  return this.service.addOrder(order.id,order.products);
 }
 @Get(':id') getOrder(@Param('id',ParseUUIDPipe) id:string,@Req() req:any){return this.service.getOrder(id,req.user.isAdmin?undefined:req.user.sub)}
 @Get() getAllOrders(@Req() req:any){return this.service.getAllOrders(req.user.isAdmin?undefined:req.user.sub)}
}
