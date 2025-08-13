import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Cloudflare {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
