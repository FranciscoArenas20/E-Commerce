import { MiddlewareConsumer, Module, NestModule, OnApplicationBootstrap } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { ProductsModule } from './modules/products/products.module';
import { AuthModule } from './modules/auth/auth.module';
import {ConfigModule, ConfigService} from '@nestjs/config'
import { typeOrmConfig } from './config/typeorm';
import {TypeOrmModule} from '@nestjs/typeorm'
import { CategoriesModule } from './categories/categories.module';
import { LoggerMiggleware } from './middlewares/logger.middleware';
import { OrdersModule } from './orders/orders.module';
import { CategoriesRepository } from './categories/categories.repository';
import { CategoriesService } from './categories/categories.service';
import { ProductsService } from './modules/products/product.service';
import { FileUploadModule } from './file-upload/file-upload.module';
import { JwtModule } from '@nestjs/jwt';
import { enviroment } from './config/enviroment';


@Module({
  imports: [
    UsersModule, // Importa el módulo de usuarios para usar sus servicios/repositorios
    ProductsModule, // Importa el módulo de productos para usar sus servicios/repositorios
    AuthModule, 
    FileUploadModule,// Importa el módulo de autenticación para usar sus servicios
    ConfigModule.forRoot({ // Configura el módulo de variables de entorno
      isGlobal: true, // Hace que las variables de entorno estén disponibles en toda la app sin reimportar
      load: [typeOrmConfig] // Carga la configuración personalizada de TypeORM desde el archivo
    }), 
    TypeOrmModule.forRootAsync({ // Configura TypeORM de forma asíncrona para usar variables de entorno
      inject: [ConfigService], // Inyecta ConfigService para poder acceder a las variables de entorno
      useFactory: (configService: ConfigService) => // Función que retorna la configuración de TypeORM
        configService.get('typeorm')!, // Obtiene la configuración 'typeorm' que cargamos con load: [typeOrmConfig]
    }), CategoriesModule, OrdersModule, FileUploadModule, JwtModule.register({
      global: true,
      secret: enviroment.JWT_SECRET,
      signOptions: {expiresIn: '60m'}
    })
  ],
  controllers: [], // Array vacío porque este módulo principal no tiene controladores propios
  providers: [], // Array vacío porque este módulo principal no tiene servicios propios
})

export class AppModule implements NestModule, OnApplicationBootstrap {
  constructor(private readonly categoriesService : CategoriesService, private readonly productService: ProductsService){}



  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiggleware)
      .forRoutes('*');
  }

  async onApplicationBootstrap() {
   await this.categoriesService.addCategories();
   console.log("Categorias cargadas")
   await this.productService.addProducts() 
   console.log("Productos Cargados")
  }
}



 