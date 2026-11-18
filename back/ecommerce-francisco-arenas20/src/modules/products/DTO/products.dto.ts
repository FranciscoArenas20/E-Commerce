import { Min, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator"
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
    @Min(0)
    "price": number

    @IsNotEmpty()
    @IsInt()
    @Min(0)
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
    @Min(0)
    "price"?: number

    @IsOptional()
    @IsInt()
    @Min(0)
    "stock"?: number

    @IsOptional()
    @IsUUID()
    "category"?: string
}