import { Body, Controller, Get, Param, Post, Put, Query } from "@nestjs/common";
import { ProductsService } from "./product.service";
import { Product } from "src/entities/product.entity";
import { CreateProductDTO } from "./DTO/products.dot";

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Post()
    async addNewProduct(@Body() product: CreateProductDTO){
        return await this.productsService.addNewProducts(product)
    }

    @Get('seeder')
    async addProducts(){
        return await this.productsService.addProducts()
    }

    @Get(':id')
    getProduct(@Param('id') id:string){
        return this.productsService.getProduct(id)
    }

      @Get()
    getproducts(@Query('page') page: string, @Query('limit') limit: string) {

        if (page && limit) {
            return this.productsService.getProducts(Number(page), Number(limit))
        } else {
            return this.productsService.getProducts(1, 5) 
        }}

    

    @Put(':id')
    updateProducts(@Param('id') id: string, @Body() product: Product){
        return this.productsService.updateProducts(id, product)
    }
    

}