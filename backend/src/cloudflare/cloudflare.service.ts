import { Injectable } from '@nestjs/common';
import { CreateCloudflareInput } from './dto/create-cloudflare.input';
import { UpdateCloudflareInput } from './dto/update-cloudflare.input';

@Injectable()
export class CloudflareService {
  create(createCloudflareInput: CreateCloudflareInput) {
    return 'This action adds a new cloudflare';
  }

  findAll() {
    return `This action returns all cloudflare`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cloudflare`;
  }

  update(id: number, updateCloudflareInput: UpdateCloudflareInput) {
    return `This action updates a #${id} cloudflare`;
  }

  remove(id: number) {
    return `This action removes a #${id} cloudflare`;
  }
}
