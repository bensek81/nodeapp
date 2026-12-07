var db = require('../database');



module.exports = {
    readData: function(callback) {
        var sql = 'SELECT * FROM db_sql.general_sql LIMIT 200';
        db.query(sql, function(err, data, fields) {
            if (err) throw err;
            return callback(data);
        });
    }

}