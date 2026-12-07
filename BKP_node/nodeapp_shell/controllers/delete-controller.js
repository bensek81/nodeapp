var deleteModel = require('../models/delete-model');
console.log("deleteModel");
console.dir(deleteModel);
module.exports = {
    deleteData: function(req, res) {

        const deleteId = req.params.id;
        deleteModel.deleteData(deleteId, function(data) {
            res.redirect('/crud/read');
            console.log(data.affectedRows + " record deleted");
        });

    }
}