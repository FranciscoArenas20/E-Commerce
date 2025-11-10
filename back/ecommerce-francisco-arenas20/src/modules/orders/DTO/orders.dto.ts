import { ArrayMinSize, IsArray, IsNotEmpty, IsString, IsUUID } from "class-validator"
import { Product } from "src/modules/products/Repository/product.entity"


export class CreateOrderDto {

    @IsNotEmpty()
    @IsString()
    @IsUUID()
    id: string


    @IsArray()
    @ArrayMinSize(1)
    products: Partial<Product[]>
}