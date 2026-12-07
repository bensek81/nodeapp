var deleteModel = require('../models/delete-model');

module.exports = {
    deleteData: function(req, res) {
        if (req.session.loggedinUser) {
            const deleteId = req.params.id;
            deleteModel.deleteData(deleteId, function(data) {
                res.redirect('/read');
                console.log(data.affectedRows + " record deleted");
            });

        } else {
            res.redirect('/login');
        }
    }
}