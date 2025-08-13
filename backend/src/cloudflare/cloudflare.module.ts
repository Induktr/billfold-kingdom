import { Module } from '@nestjs/common';
import { CloudflareService } from './cloudflare.service';
import { CloudflareResolver } from './cloudflare.resolver';

@Module({
  providers: [CloudflareResolver, CloudflareService],
})
export class CloudflareModule {}
