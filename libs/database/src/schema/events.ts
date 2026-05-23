import { index, jsonb, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { applications } from "./applications";

export const events = pgTable('events', {
    id: uuid('id').primaryKey().defaultRandom(),
    applicationId: uuid('application_id').notNull().references(() => applications.id, { onDelete: 'cascade' }),
    eventType: varchar('event_type', { length: 255 }).notNull(),
    payload: jsonb('payload').notNull(),
    idempotencyKey: varchar('idempotency_key', { length: 255 }),
    createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => [
    index('idx_events_application_id').on(table.applicationId),
    index('idx_events_created_at').on(table.createdAt),
]);