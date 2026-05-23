import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from '@app/database';
import { AppConfigModule } from '@app/config';
import { ApplicationsModule } from './applications/applications.module';

@Module({
  imports: [AppConfigModule, DatabaseModule, ApplicationsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
