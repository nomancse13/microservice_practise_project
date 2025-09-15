// service-a.service.ts
import { Injectable } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Injectable()
export class ServiceAService {

  async getHello(name: string) {
    const str = `Hello from Service A ${name}`;
    return str;
  }
}