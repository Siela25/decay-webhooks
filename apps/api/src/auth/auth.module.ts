import { DatabaseModule } from '@app/database';
import { Module } from '@nestjs/common';
import { ApiKeyGuard } from './api-key/api-key.guard';

@Module({
    imports: [DatabaseModule],
    providers: [ApiKeyGuard],
    exports: [ApiKeyGuard],
})
export class AuthModule {}
