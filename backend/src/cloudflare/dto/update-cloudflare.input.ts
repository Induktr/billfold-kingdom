import { CreateCloudflareInput } from './create-cloudflare.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateCloudflareInput extends PartialType(CreateCloudflareInput) {
  @Field(() => Int)
  id: number;
}
