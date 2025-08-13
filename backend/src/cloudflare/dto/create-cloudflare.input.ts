import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateCloudflareInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
