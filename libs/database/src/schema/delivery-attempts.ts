import { index, integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { endpoints } from "./endpoints";
import { events } from "./events";

export const deliveryAttempts = pgTable('delivery_attempts', {
    id: uuid('id').primaryKey().defaultRandom(),
    eventId: uuid('event_id').notNull().references(() => events.id, { onDelete: 'cascade' }),
    endpointId: uuid('endpoint_id').notNull().references(() => endpoints.id, { onDelete: 'cascade' }),
    attemptNumber: integer('attempt_number').notNull().default(1),
    statusCode: integer('status_code'),
    responseBody: text('response_body'),
    latencyMs: integer('latency_ms'),
    nextAttemptAt: timestamp('next_attempt_at'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => [
    index('idx_delivery_attempts_event_id').on(table.eventId),
    index('idx_delivery_attempts_endpoint_id').on(table.endpointId),
    index('idx_delivery_attempts_created_at').on(table.createdAt),
]);