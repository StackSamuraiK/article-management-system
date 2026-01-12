import { Pool } from 'pg';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Create connection pool
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});
pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
});
export async function runMigrations() {
    try {
        const client = await pool.connect();
        const schemaPath = path.join(process.cwd(), 'src', 'db', 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf-8');
        await client.query(schema);
        console.log('Database migrations completed successfully');
        client.release();
    }
    catch (error) {
        console.error('Migration error:', error);
        process.exit(1);
    }
}
export async function testConnection() {
    try {
        const result = await pool.query('SELECT NOW()');
        console.log('Database connected successfully:', result.rows[0]);
        return true;
    }
    catch (error) {
        console.error('Database connection failed:', error);
        return false;
    }
}
export default pool;
//# sourceMappingURL=db.js.map