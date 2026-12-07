var createModel = require('../models/create-model');
module.exports = {
    crudForm: function(req, res) {
        res.render('crud-form');
    },
    createData: function(req, res) {
        const inputData = {
            email: req.body.email_address,
            title: req.body.title,
            description: req.body.description,
            link: req.body.link
        };
        createModel.createData(inputData, function(data) {
            res.redirect('/crud/form');
            console.log(data.affectedRows + " record created");
        });
    }

}