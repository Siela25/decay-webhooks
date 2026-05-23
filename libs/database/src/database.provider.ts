import { Provider } from "@nestjs/common";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import { ConfigService } from "@nestjs/config";
import { Env } from "@app/config";

export const DRIZZLE = Symbol('DRIZZLE');

export const DatabaseProvider: Provider = {
    provide: DRIZZLE,
    inject: [ConfigService],
    useFactory: (config: ConfigService<Env, true>) => {
        const databaseUrl = config.get('DATABASE_URL', { infer: true });
        
        const client = postgres(databaseUrl);
        return drizzle(client, { schema });
    }
};