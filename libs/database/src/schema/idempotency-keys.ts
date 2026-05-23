import { index, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { applications } from "./applications";

export const idempotencyKeys = pgTable('idempotency_keys', {
    id: uuid('id').primaryKey().defaultRandom(),
    applicationId: uuid('application_id').notNull().references(() => applications.id, { onDelete: 'cascade' }),
    key: varchar('key', { length: 255 }).notNull(),
    eventId: uuid('event_id').notNull(),
    
    expiresAt: timestamp('expires_at').notNull(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => [
    index('idx_idempotency_keys_application_id_key').on(table.applicationId, table.key),
]);