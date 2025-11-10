import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from 'src/modules/orders/Repository/order.entity';
import { Product } from 'src/modules/products/Repository/product.entity';
import { OrdersRepository } from './orders.repository';
import { User } from '../users/Repository/users.entity';
import { OrderDetail } from './Repository/order-detail.entity';

@Module({
  imports:[TypeOrmModule.forFeature([User, Order, OrderDetail, Product])],
  controllers: [OrdersController],
  providers: [OrdersService, OrdersRepository]
})
export class OrdersModule {}
