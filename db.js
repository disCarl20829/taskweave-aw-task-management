require('dotenv').config();
const mysql = require('mysql2');
const connect_pool = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME || 'task_management',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});
module.exports = connect_pool.promise();
