import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminModule } from './admin/admin.module';
@Module({
  imports: [ConfigModule.forRoot({
    isGlobal:true,
    envFilePath: '.env'
  }),
  TypeOrmModule.forRoot({
    type:"postgres",
    host:process.env.DB_HOST,
    port: Number(process.env.PO_PORT),
    username: process.env.DB_USERNAME,
    password:process.env.DB_PASS,
    database: process.env.DB_NAME,
    synchronize:true,
    autoLoadEntities: true
  }),
  AdminModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
