var db = require('../database');
var config = require('./../config');

module.exports = {
    deleteData: function(deleteId, callback) {
        console.log("deleteId");
        console.dir(deleteId);
        var sql = `DELETE FROM ${config.database.db}.${config.database.table} WHERE id = ?`;
        db.query(sql, [deleteId], function(err, data) {
            if (err) throw err;
            return callback(data);
        });
    }
}