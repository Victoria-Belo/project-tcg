import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppService } from './service/app.service';
import { AppController } from './controller/app.controller';
import { CardController } from './controller/CardController';
import { UserController } from './controller/UserController';
import { Card } from './entitie/Card';
import { User } from './entitie/User';
import { CardService } from './service/CardService';
import { Userservice } from './service/UserService';
import { AuthModule } from './auth/auth.module';


@Module({ 
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'database.sqlite', 
      autoLoadEntities: true,
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Card, User]),
    AuthModule,
  ],
  controllers: [AppController, CardController, UserController],
  providers: [AppService, CardService, Userservice],
})
export class AppModule {}
