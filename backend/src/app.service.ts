import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hi, Today we can development this project Billfold Kingdom';
  }
}
