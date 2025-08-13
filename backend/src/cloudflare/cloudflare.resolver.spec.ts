import { Test, TestingModule } from '@nestjs/testing';
import { CloudflareResolver } from './cloudflare.resolver';
import { CloudflareService } from './cloudflare.service';

describe('CloudflareResolver', () => {
  let resolver: CloudflareResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CloudflareResolver, CloudflareService],
    }).compile();

    resolver = module.get<CloudflareResolver>(CloudflareResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
