import { IsNotEmpty, IsNumber, IsString, IsUUID } from "class-validator"
import { Categories } from "src/entities/category.entity"


export class CreateProductDTO {

    @IsNotEmpty()
    @IsString()
    "name": string

    @IsNotEmpty()
    @IsString()
    "description": string

    @IsNotEmpty()
    @IsNumber()
    "price": number

    @IsNotEmpty()
    @IsNumber()
    "stock": number

    @IsNotEmpty()
    @IsUUID()
    "category": string
}