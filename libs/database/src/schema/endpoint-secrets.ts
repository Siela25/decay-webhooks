import { boolean, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { endpoints } from "./endpoints";


export const endpointSecrets = pgTable('endpoint_secrets', {
    id: uuid('id').primaryKey().defaultRandom(),
    endpointId: uuid('endpoint_id').notNull().references(() => endpoints.id, { onDelete: 'cascade' }),
    secret: varchar('secret', { length: 512 }).notNull(),
    isActive: boolean('is_active').notNull().default(true),

    createdAt: timestamp('created_at').notNull().defaultNow(),
    expiresAt: timestamp('expires_at'),
});