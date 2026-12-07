var mysql = require('mysql');

var pool = mysql.createPool({
    connectionLimit: 10,
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '123',
    port: Number(process.env.DB_PORT) || 3306,
    database: process.env.DB_NAME || 'db_node'
});
pool.getConnection(function(err, conn) {
    if (err) {
        console.error('Database connection error (db_node):', err.message);
        return;
    }
    if (conn) conn.release();
    console.log('Database (db_node) is connected successfully !');
});
module.exports = pool;
