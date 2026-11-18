import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { LoggerGlobal, LoggerMiggleware, LoggerTimeGlobal } from './middlewares/logger.middleware';
import { enviroment } from './config/enviroment';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: (process.env.FRONTEND_ORIGINS || 'http://localhost:5173').split(',').map(origin => origin.trim()),
  });
  
  // app.use(LoggerGlobal)
  // app.use(LoggerTimeGlobal)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true
  }))

  const options = new DocumentBuilder()
  .setTitle("Proyecto Integrador M4 FT66")
  .setDescription("Aplicacion desarrollada con NestJS")
  .setVersion("1.0.0")
  .addBearerAuth()
  .build();

  const document = SwaggerModule.createDocument(app, options)

  SwaggerModule.setup("api", app, document)
  
  await app.listen(enviroment.PORT || 3000);
  console.log(`Escuchando en el puerto ${enviroment.PORT}`)
  
}
bootstrap();
