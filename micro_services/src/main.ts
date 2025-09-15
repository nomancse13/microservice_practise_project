import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // const tt = await app.startAllMicroservices();
  
  await app.listen(3000);
}
bootstrap();
