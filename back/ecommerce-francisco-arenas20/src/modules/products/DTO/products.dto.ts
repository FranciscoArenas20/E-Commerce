import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator"
import { Categories } from "src/modules/categories/Repository/category.entity"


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

export class UpdateProductDTO {

    @IsOptional()
    @IsString()
    "name"?: string

    @IsOptional()
    @IsString()
    "description"?: string

    @IsOptional()
    @IsNumber()
    "price"?: number

    @IsOptional()
    @IsNumber()
    "stock"?: number

    @IsOptional()
    @IsUUID()
    "category"?: string
}