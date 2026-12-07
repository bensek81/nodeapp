var db = require('../database');



module.exports = {
    readData: function(callback) {
        var sql = 'SELECT * FROM db_node.general_node LIMIT 200';
        db.query(sql, function(err, data, fields) {
            if (err) throw err;
            return callback(data);
        });
    }

}