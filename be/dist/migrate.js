import { runMigrations, testConnection } from './db/db.js';
async function main() {
    console.log('🚀 Starting database migration...');
    const connected = await testConnection();
    if (connected) {
        await runMigrations();
        console.log('✨ All done!');
        process.exit(0);
    }
    else {
        console.log('Failed to connect to database');
        process.exit(1);
    }
}
main();
//# sourceMappingURL=migrate.js.map