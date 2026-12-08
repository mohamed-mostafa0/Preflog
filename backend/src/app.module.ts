import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from 'prisma/prisma.module';
import { GlobalModule } from './Modules/global.module';
import { AuthModule } from './Auth/auth.module';
import { ProjectModule } from './Project/project.module';
import { APP_FILTER } from '@nestjs/core';
import { PrismaExceptionFilter } from './Common/Filters/prisma-exception.filter';
import { EndpointModule } from './Endpoint/endpoint.module';
import { VercelModule } from './Vercel/vercel.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    GlobalModule,
    AuthModule,
    ProjectModule,
    EndpointModule,
    VercelModule
  ],
    providers: [
        {
            provide: APP_FILTER,
            useClass: PrismaExceptionFilter
        }
    ]
})
export class AppModule {}