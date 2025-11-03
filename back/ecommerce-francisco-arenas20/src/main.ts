import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { LoggerGlobal, LoggerMiggleware, LoggerTimeGlobal } from './middlewares/logger.middleware';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // app.use(LoggerGlobal)
  // app.use(LoggerTimeGlobal)
  await app.listen(process.env.PORT ?? 3000);
  console.log("Escuchando en el puerto 3000")
}
bootstrap();
