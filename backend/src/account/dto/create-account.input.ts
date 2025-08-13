import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateAccountInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  id: number;

  @Field()
  сheck: string;
}
