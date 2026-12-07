var db = require('../database');
module.exports = {
    editData: function(editId, callback) {

        var sql = `SELECT * FROM db_sql.general_sql WHERE id = ?`;
        db.query(sql, [editId], function(err, data) {
            if (err) throw err;
            console.log("data[0]");
            console.dir(data[0]);
            return callback(data[0]);
        });
    },
    updateData: function(inputData, updateId, callback) {

        var sql = `UPDATE db_sql.general_sql SET ? WHERE id= ?`;
        db.query(sql, [inputData, updateId], function(err, data) {
            if (err) throw err;
            return callback(data);
        });
    }
}