import { pgEnum, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { applications } from "./applications";

export const endpointStatusEnum = pgEnum('endpoint_status', ['active', 'paused', 'disabled']);

export const endpoints = pgTable('endpoints', {
    id: uuid('id').primaryKey().defaultRandom(),
    applicationId: uuid('application_id').notNull().references(() => applications.id, { onDelete: 'cascade' }),
    url: varchar('url', { length: 2048 }).notNull(),
    status: endpointStatusEnum('status').notNull().default('active'),

    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow().$onUpdateFn(() => new Date()),
});