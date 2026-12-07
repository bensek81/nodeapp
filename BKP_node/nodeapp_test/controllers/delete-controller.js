var deleteModel = require('../models/delete-model');
var  chalk  = require('chalk');
const log = console.log;

module.exports = {
    deleteData: function(req, res) {
        if (req.session.loggedinUser) {
            const deleteId = req.params.id;
            deleteModel.deleteData(deleteId, function(data) {
                
                log(chalk.yellow(data.affectedRows + " record deleted"));
                res.redirect('/read');
            });

        } else 
        {
            req.session.return_to ='/links/show/' + deleteId;
            res.redirect('/login');
        }
    }
}