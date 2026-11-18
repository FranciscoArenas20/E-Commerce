import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Order } from './Repository/order.entity';
import { OrderDetail } from './Repository/order-detail.entity';
import { Product } from '../products/Repository/product.entity';
import { User } from '../users/Repository/users.entity';
@Injectable()
export class OrdersRepository {
 constructor(private readonly db: DataSource) {}
 async addOrder(userId: string, input: {id:string; quantity?:number}[]) {
  return this.db.transaction(async manager => {
   const user = await manager.findOneBy(User, {id:userId});
   if (!user) throw new NotFoundException('Usuario no encontrado');
   const counts = new Map<string,number>();
   for (const item of input) counts.set(item.id,(counts.get(item.id)||0)+(item.quantity||1));
   const products: Product[] = []; const items: OrderDetail['items'] = [];
   for (const id of [...counts.keys()].sort()) {
    const product = await manager.findOne(Product,{where:{id},lock:{mode:'pessimistic_write'}});
    const quantity = counts.get(id)!;
    if (!product || product.stock < quantity) throw new BadRequestException('Producto no disponible o stock insuficiente');
    items.push({id,name:product.name,price:Number(product.price),quantity});
    product.stock -= quantity; await manager.save(product); products.push(product);
   }
   const order = await manager.save(Order, manager.create(Order,{user,date:new Date()}));
   const price = Math.round(items.reduce((sum,p)=>sum+p.price*p.quantity,0)*100)/100;
   await manager.save(OrderDetail,manager.create(OrderDetail,{order,price,products,items}));
   return manager.findOne(Order,{where:{id:order.id},relations:{orderDetail:{products:true}}});
  });
 }
 async getOrder(id:string, userId?:string) {
  const order = await this.db.getRepository(Order).findOne({where:{id,...(userId?{user:{id:userId}}:{})},relations:{orderDetail:{products:true}}});
  if (!order) throw new NotFoundException('Pedido no encontrado'); return order;
 }
 getAllOrders(userId?:string) {
  return this.db.getRepository(Order).find({where:userId?{user:{id:userId}}:{},relations:{orderDetail:{products:true}},order:{date:'DESC'}});
 }
}
