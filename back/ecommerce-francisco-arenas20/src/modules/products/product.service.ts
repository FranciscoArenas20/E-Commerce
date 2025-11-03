import { Injectable } from "@nestjs/common";
import { ProductsRepository } from "./products.repository";
import { Product } from "src/entities/product.entity";

@Injectable()
export class ProductsService{
    constructor(private productsRepository:ProductsRepository){}
    
    getProducts(page:number, limit:number){
        return this.productsRepository.getProducts(page, limit)
    }

    getProduct(id: string){
        return this.productsRepository.getProduct(id)
    }

    async addProducts(){
        return await this.productsRepository.addProducts()
    }

    updateProducts(id:string, product: Product){
        return this.productsRepository.updateProducts(id, product)
    }
}