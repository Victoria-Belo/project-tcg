import { Module } from '@nestjs/common';
import { AppService } from './service/app.service';
import { AppController } from './controller/app.controller';
import { CardController } from './controller/CardController';
import { UserController } from './controller/UserController';

@Module({
  imports: [],
  controllers: [AppController, CardController, UserController],
  providers: [AppService],
})
export class AppModule {}
