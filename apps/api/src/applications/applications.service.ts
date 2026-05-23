import { DRIZZLE, type DrizzleDB } from '@app/database';
import { Inject, Injectable } from '@nestjs/common';
import { CreateApplicationDto } from './dto/create-application.dto';
import { applications } from '@app/database/schema';

@Injectable()
export class ApplicationsService {
    constructor(@Inject(DRIZZLE) private readonly db: DrizzleDB) {}

    async create(dto: CreateApplicationDto) {
        const [application] = await this.db
        .insert(applications)
        .values(dto)
        .returning();

        return application;
    }

    async findAll() {
        return this.db.select().from(applications);
    }
}
