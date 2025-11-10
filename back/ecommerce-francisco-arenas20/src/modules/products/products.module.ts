import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ProductsService } from "./product.service";
import { ProductsController } from "./products.controller";
import { LoggerMiggleware } from "src/middlewares/logger.middleware";
import { ProductsRepository } from "./products.repository";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Product } from "src/modules/products/Repository/product.entity";
import { Categories } from "src/modules/categories/Repository/category.entity";

@Module({
    imports: [TypeOrmModule.forFeature([Product, Categories])],
    providers:[ProductsService, ProductsRepository],
    controllers:[ProductsController],
    exports:[ProductsService]
})
export class ProductsModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        // consumer.apply(LoggerMiggleware).forRoutes('users');
    }
}