import { Type } from 'class-transformer';
import { ArrayMinSize, ArrayMaxSize, IsArray, IsInt, IsOptional, IsUUID, Min, Max, ValidateNested } from 'class-validator';
export class OrderProductDto {
 @IsUUID() id: string;
 @IsOptional() @IsInt() @Min(1) @Max(999) quantity?: number;
}
export class CreateOrderDto {
 @IsUUID() id: string;
 @IsArray() @ArrayMinSize(1) @ArrayMaxSize(100) @ValidateNested({each:true}) @Type(() => OrderProductDto) products: OrderProductDto[];
}
