import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ProductsService } from "./product.service";
import { ProductsController } from "./products.controller";
import { LoggerMiggleware } from "src/middlewares/logger.middleware";
import { ProductsRepository } from "./products.repository";

@Module({
    providers:[ProductsService, ProductsRepository],
    controllers:[ProductsController]
})
export class ProductsModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        // consumer.apply(LoggerMiggleware).forRoutes('users');
    }
}