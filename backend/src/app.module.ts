import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AccountModule } from './account/account.module';
import { TransactionModule } from './transaction/transaction.module';
import { CloudflareModule } from './cloudflare/cloudflare.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [AccountModule, TransactionModule, CloudflareModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
