var db = require('../database');
module.exports = {
    createData: function(inputData, callback) {
        var sql = 'INSERT INTO db_python.general_python SET ?';
        db.query(sql, inputData, function(err, data) {
            if (err) throw err;
            return callback(data);
        });
    }
}