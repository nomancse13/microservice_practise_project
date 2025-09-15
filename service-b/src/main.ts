import { NestFactory } from '@nestjs/core';
import { ServiceBModule } from './service-b.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
 
async function bootstrap() {
  const app = await NestFactory.create(ServiceBModule);
  await app.listen(3002);
}
bootstrap();
