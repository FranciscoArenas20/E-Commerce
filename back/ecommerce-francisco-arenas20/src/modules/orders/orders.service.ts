import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';

@Injectable()
export class OrdersService {
constructor(private readonly orderRepository : OrdersRepository){}

addOrder(userId: string, products: any){
    return this.orderRepository.addOrder(userId,products)
}

getOrder(id: string){

    return this.orderRepository.getOrder(id)
}

async getAllOrders(){
    return this.orderRepository.getAllOrders()
}
}
