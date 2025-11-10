import { Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";

import { Order } from "src/modules/orders/Repository/order.entity";
import { Product } from "src/modules/products/Repository/product.entity";

import { Repository } from "typeorm";
import { OrderDetail } from "./Repository/order-detail.entity";
import { User } from "../users/Repository/users.entity";

@Injectable()
export class OrdersRepository{
    constructor(
        @InjectRepository(Product)
        private readonly productDBRepository: Repository<Product>,
        @InjectRepository(Order)
        private readonly orderDBRepository: Repository<Order>,
        @InjectRepository(OrderDetail)
        private readonly orderDetailRBRepository: Repository<OrderDetail>,
        @InjectRepository(User)
        private readonly userDBRepository: Repository<User>
    ) {}

    async addOrder(userId: string, products: any){

        const user = await this.userDBRepository.findOneBy({id: userId})
            if(!user){
                return `Usuario con id ${userId} no encontrado`
            }

        const order = new Order();
        order.date = new Date();
        order.user = user;

        const newOrder = await this.orderDBRepository.save(order)

        const productsArray = await Promise.all(
            products.map(async (element) =>{
                const product = await this.productDBRepository.findOneBy({
                    id: element.id,
                })

            if(!product){
                return `el producto con id ${element.id} no existe`
            }

            await this.productDBRepository.update(
                {id: element.id},
                {stock: product.stock - 1},
            )

            return product;
            })
        )

        const total = productsArray.reduce(
            (sum, product) => sum + Number(product.price), 0
        );

        const orderDetail = new OrderDetail();
        orderDetail.price = Number(Number(total).toFixed(2))
        orderDetail.products = productsArray
        orderDetail.order = newOrder;
        await this.orderDetailRBRepository.save(orderDetail);

        return await this.orderDBRepository.find({
            where: {id: newOrder.id},
            relations: {
                orderDetail: {
                    products: true
                }
            }
                
            })
        }

    async getOrder(id: string){
        const order = await this.orderDBRepository.findOne({
            where: {id},
            relations:{
                orderDetail: {
                    products: true
                }
            }
        })

        if (!order){
            return `Orden con id ${id} no encontrada`
        }
        return order
    }

    async getAllOrders(){
        return this.orderDBRepository.find()
    }
        
    }
