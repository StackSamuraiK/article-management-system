import { Pool } from 'pg';
declare const pool: Pool;
export declare function runMigrations(): Promise<void>;
export declare function testConnection(): Promise<boolean>;
export default pool;
//# sourceMappingURL=db.d.ts.map