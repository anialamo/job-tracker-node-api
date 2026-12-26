import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
    host: process.env.DB_HOST ?? '',
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? '',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME ?? '',
    ssl: {
        rejectUnauthorized: false
    }
});

const [rows] = await connection.query('SELECT 1 AS ok');
console.log('Conectado:', rows);

await connection.end();