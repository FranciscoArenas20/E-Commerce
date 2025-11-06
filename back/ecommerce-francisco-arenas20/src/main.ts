import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { LoggerGlobal, LoggerMiggleware, LoggerTimeGlobal } from './middlewares/logger.middleware';
import { enviroment } from './config/enviroment';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // app.use(LoggerGlobal)
  // app.use(LoggerTimeGlobal)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true
  }))
  
  await app.listen(enviroment.PORT);
  console.log(`Escuchando en el puerto ${enviroment.PORT}`)
  
}
bootstrap();
