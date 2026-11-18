import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
@Injectable()
export class OrdersService {
 constructor(private readonly repository:OrdersRepository) {}
 addOrder(id:string,products:any){return this.repository.addOrder(id,products)}
 getOrder(id:string,userId?:string){return this.repository.getOrder(id,userId)}
 getAllOrders(userId?:string){return this.repository.getAllOrders(userId)}
}
