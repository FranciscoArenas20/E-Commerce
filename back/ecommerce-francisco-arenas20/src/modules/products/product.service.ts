import { Injectable } from "@nestjs/common";
import { ProductsRepository } from "./products.repository";
import { Product } from "src/modules/products/Repository/product.entity";
import { CreateProductDTO, UpdateProductDTO } from "./DTO/products.dto";

@Injectable()
export class ProductsService{
    constructor(private productsRepository:ProductsRepository){}

    async addNewProducts(product: CreateProductDTO){
        return await this.productsRepository.addNewProduct(product)
    }
    
    getProducts(page:number, limit:number){
        return this.productsRepository.getProducts(page, limit)
    }

    getProduct(id: string){
        return this.productsRepository.getProduct(id)
    }

    async addProducts(){
        return await this.productsRepository.addProducts()
    }

    async updateProducts(id:string, product: any){
        return await this.productsRepository.updateProducts(id, product)
    }

    async deleteProduct(id:string){
        return await this.productsRepository.deleteProduct(id)
    }


}