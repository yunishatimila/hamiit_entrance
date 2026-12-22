import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { neon, NeonQueryFunction } from '@neondatabase/serverless';

@Injectable()
export class NeonService {
  private readonly logger = new Logger(NeonService.name);
  private client: NeonQueryFunction<false, false> | null = null;

  private getClient(): NeonQueryFunction<false, false> {
    if (this.client) return this.client;

    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new ServiceUnavailableException(
        'DATABASE_URL environment variable is not configured.',
      );
    }

    this.client = neon(databaseUrl);
    return this.client;
  }

  /**
   * Executes a parameterized SQL query against NeonDB.
   * Always pass user inputs in the params array ($1, $2, ...) to prevent SQL injection.
   */
  async query<T = Record<string, unknown>>(
    sqlText: string,
    params: unknown[] = [],
  ): Promise<T[]> {
    try {
      const sql = this.getClient();
      const rows = await sql.query(sqlText, params);
      return rows as T[];
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown database error';
      this.logger.error(`NeonDB query failed: ${message}`);
      throw new ServiceUnavailableException('Database query failed.');
    }
  }

  /**
   * Verifies NeonDB connectivity by running SELECT NOW().
   */
  async ping(): Promise<{ connected: boolean; dbTime?: string; error?: string }> {
    try {
      const rows = await this.query<{ now: string }>('SELECT NOW() AS now');
      return {
        connected: true,
        dbTime: rows[0]?.now ? new Date(rows[0].now).toISOString() : undefined,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Connection failed';
      return {
        connected: false,
        error: message,
      };
    }
  }
}
