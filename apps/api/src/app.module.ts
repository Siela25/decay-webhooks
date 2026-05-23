import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from '@app/database';
import { AppConfigModule } from '@app/config';
import { ApplicationsModule } from './applications/applications.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [AppConfigModule, DatabaseModule, ApplicationsModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
