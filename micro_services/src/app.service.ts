// app.service.ts (Gateway)
import { Injectable } from '@nestjs/common';
 
@Injectable()
export class AppService {
  async getHello(serviceA: any, serviceB: any) {
    
    return `Service A says: ${serviceA}, Service B says: ${serviceB}`;
  }
}

