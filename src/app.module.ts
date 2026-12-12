import { Module } from '@nestjs/common';
import { AppService } from './service/app.service';
import { AppController } from './controller/app.controller';
import { CardController } from './controller/CardController';
import { UserController } from './controller/UserController';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Card } from './entitie/Card';
import { CardService } from './service/CardService';
import { User } from './entitie/User';
import { Userservice } from './service/UserService';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'database.sqlite', // Vai criar esse arquivo na raiz do projeto
      autoLoadEntities: true,
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Card, User]),
  ],
  controllers: [AppController, CardController, UserController],
  providers: [AppService, CardService, Userservice],
})
export class AppModule {}
