import { DRIZZLE, type DrizzleDB } from '@app/database';
import { Inject, Injectable } from '@nestjs/common';
import { CreateApplicationDto } from './dto/create-application.dto';
import { applications } from '@app/database/schema';
import { generateApiKey, hashApiKey } from '../auth/api-key.utils';

@Injectable()
export class ApplicationsService {
    constructor(@Inject(DRIZZLE) private readonly db: DrizzleDB) {}

    async create(dto: CreateApplicationDto) {
        const apiKey = generateApiKey();
        const apiKeyHash = hashApiKey(apiKey);

        const [application] = await this.db
        .insert(applications)
        .values({ ...dto, apiKeyHash })
        .returning();

        return { ...application, apiKey };
    }

    async findAll() {
        return this.db.select().from(applications);
    }
}
