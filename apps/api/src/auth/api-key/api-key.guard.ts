import { DRIZZLE, type DrizzleDB } from '@app/database';
import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { hashApiKey } from '../api-key.utils';
import { applications } from '@app/database/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(@Inject(DRIZZLE) private readonly db: DrizzleDB) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    if (!apiKey) {
      throw new UnauthorizedException('API key is missing');
    }

    const apiKeyHash = hashApiKey(apiKey);

    const [application] = await this.db
      .select()
      .from(applications)
      .where(eq(applications.apiKeyHash, apiKeyHash))
      .limit(1);

    if (!application) {
      throw new UnauthorizedException('Invalid API key');
    }

    request.application = application;
    return true;
  }
}
