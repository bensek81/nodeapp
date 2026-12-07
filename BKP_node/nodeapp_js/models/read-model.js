var db = require('../database');



module.exports = {
    readData: function(callback) {
        var sql = 'SELECT * FROM db_javascript.general_javascript LIMIT 200';
        db.query(sql, function(err, data, fields) {
            if (err) throw err;
            return callback(data);
        });
    }

}