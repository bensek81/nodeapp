var mysql = require('mysql');
var config = require('./config');

var pool = mysql.createPool({
    connectionLimit: 10,
    host: config.database.host,
    user: config.database.user,
    password: config.database.password,
    port: config.database.port || 3306,
    database: config.database.db
});
pool.getConnection(function(err, conn) {
    if (err) {
        console.error('Database connection error:', err.message);
        return;
    }
    if (conn) conn.release();
    console.log('Database is connected successfully !');
});
module.exports = pool;
