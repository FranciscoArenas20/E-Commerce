import { Body, Controller, Get, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { ProductsService } from "./product.service";
import { Product } from "src/modules/products/Repository/product.entity";
import { CreateProductDTO, UpdateProductDTO } from "./DTO/products.dto";
import { AuthGuard } from "../auth/guards/auth.guards";
import { RolesGuard } from "../auth/guards/roles.guard";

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
    @UseGuards(AuthGuard, RolesGuard)
    updateProducts(@Param('id') id: string, @Body() product: UpdateProductDTO){
        return this.productsService.updateProducts(id, product)
    }

    @Put('delete/:id')
    deleteProduct(@Param("id") id: string){
        return this.productsService.deleteProduct(id)
    }

    
    

}