// db.js
import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    user: process.env.PGUSER,
    host: process.env.PGHOST,
    database: process.env.PGDATABASE,
    password: process.env.PGPASSWORD,
    port: process.env.PGPORT,
});

try {
    await pool.connect();
    console.log('Connected to PostgreSQL');
} catch (err) {
    console.error('Connection error', err.stack);
}

export default pool;
