var createModel = require('../models/create-model');
module.exports = {
    crudForm: function(req, res) {
        if (req.session.loggedinUser) {
            res.render('crud-form');
        } else {
            res.redirect('/login');
        }
    },
    createData: function(req, res) {
        if (req.session.loggedinUser) {
            const inputData = {
                email: req.body.email_address,
                title: req.body.title,
                description: req.body.description,
                link: req.body.link
            };
            createModel.createData(inputData, function(data) {
                res.redirect('/links/show/' + data.insertId);
                console.log(data.affectedRows + " record created");
            });
        } else {
            res.redirect('/login');
        }

    }
}