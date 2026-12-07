var db = require('../database');
module.exports = {
    deleteData: function(deleteId, callback) {
        console.log("deleteId");
        console.dir(deleteId);
        var sql = 'DELETE FROM db_shell.general_shell WHERE id = ?';
        db.query(sql, [deleteId], function(err, data) {
            if (err) throw err;
            return callback(data);
        });
    }
}