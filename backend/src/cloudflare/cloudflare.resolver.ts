import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { CloudflareService } from './cloudflare.service';
import { Cloudflare } from './entities/cloudflare.entity';
import { CreateCloudflareInput } from './dto/create-cloudflare.input';
import { UpdateCloudflareInput } from './dto/update-cloudflare.input';

@Resolver(() => Cloudflare)
export class CloudflareResolver {
  constructor(private readonly cloudflareService: CloudflareService) {}

  @Mutation(() => Cloudflare)
  createCloudflare(@Args('createCloudflareInput') createCloudflareInput: CreateCloudflareInput) {
    return this.cloudflareService.create(createCloudflareInput);
  }

  @Query(() => [Cloudflare], { name: 'cloudflare' })
  findAll() {
    return this.cloudflareService.findAll();
  }

  @Query(() => Cloudflare, { name: 'cloudflare' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.cloudflareService.findOne(id);
  }

  @Mutation(() => Cloudflare)
  updateCloudflare(@Args('updateCloudflareInput') updateCloudflareInput: UpdateCloudflareInput) {
    return this.cloudflareService.update(updateCloudflareInput.id, updateCloudflareInput);
  }

  @Mutation(() => Cloudflare)
  removeCloudflare(@Args('id', { type: () => Int }) id: number) {
    return this.cloudflareService.remove(id);
  }
}
