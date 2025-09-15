// service-b.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class ServiceBService {
  getHello(name: string): string {
    return `Hello from Service B ${name}`;
  }
}


