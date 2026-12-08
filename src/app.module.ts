import { Module } from '@nestjs/common';
import { AppService } from './service/app.service';
import { AppController } from './controller/app.controller';
import { CardController } from './controller/CardController';

@Module({
  imports: [],
  controllers: [AppController, CardController],
  providers: [AppService],
})
export class AppModule {}
