// service-b.controller.ts
import { Controller, Get } from '@nestjs/common';
import { ServiceBService } from './service-b.service';
import { EventPattern, MessagePattern } from '@nestjs/microservices';

@Controller()
export class ServiceBController {
  constructor(private readonly serviceBService: ServiceBService) {}

  @Get('hello')
  getHello(name: string) {    
    return this.serviceBService.getHello(name);
  }
}