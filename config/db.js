const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
    port: process.env.DB_PORT,
    waitForConnections: true,
    queueLimit: 0
});

(async () => {
    try {
        const connection = await pool.getConnection();
        console.log(`Database Connection Establish`);
        connection.release();
    } catch (err) {
        console.error(`Error Database Connection : `, err);
    }
})

module.exports = pool;