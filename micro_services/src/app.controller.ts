// app.controller.ts (Gateway)
import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy } from '@nestjs/microservices';

@Controller('gateway')
export class AppController {
  constructor(@Inject('SERVICE_A') private readonly clientA: ClientProxy, @Inject('SERVICE_B') private readonly clientB: ClientProxy,  private readonly appService: AppService,) {}

  @Get('link')
   async getHello(){  

    const resultA =  await this.clientA.send('getHello', 'nomanA').toPromise();
    
    const resultB =  await this.clientB.send('getHello', 'nomanB').toPromise();

    const service_result = await this.appService.getHello(resultA, resultB);

    return service_result;
  }
}


