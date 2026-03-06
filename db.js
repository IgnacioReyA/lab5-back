const mysql = require('mysql2/promise');
require('dotenv').config();

const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT } = process.env;

if (!DB_HOST || !DB_USER || !DB_NAME) {
  throw new Error('Missing DB env vars: DB_HOST, DB_USER, DB_NAME');
}

const pool = mysql.createPool({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD || '',
  database: DB_NAME,
  port: DB_PORT ? Number(DB_PORT) : 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function testConnection() {
    try {
        const connection = await pool.getConnection();
        connection.release();
        console.log('Conexión a MySQL establecida con éxito');
    } catch (error) {
        console.error('Error al conectar a MySQL:', error);
    }
}
testConnection();

module.exports = pool;
