// service-a.controller.ts
import { Controller, Get } from '@nestjs/common';
import { ServiceAService } from './service-a.service';
import { EventPattern, MessagePattern } from '@nestjs/microservices';

@Controller()
export class ServiceAController {
  constructor(private readonly serviceAService: ServiceAService) {}

  @Get('hello')
  async getHello(name: string) {
    const naming = await this.serviceAService.getHello(name);
    return naming;
  }
}