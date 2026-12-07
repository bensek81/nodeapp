var createModel = require('../models/create-model');
var  chalk  = require('chalk');
const log = console.log;

module.exports = {
    crudForm: function(req, res) 
    {
        if (req.session.loggedinUser) 
        {
            res.render('crud-form');
        } 
        else 
        {
            req.session.return_to = '/form';
            res.redirect('/login');
        }
    },
    createData: function(req, res) 
    {
        if (req.session.loggedinUser) 
        {
            const inputData = 
            {
                email: req.body.email_address,
                title: req.body.title,
                description: req.body.description,
                link: req.body.link
            };
            createModel.createData(inputData, function(data) 
            {
                res.redirect('/links/show/' + data.insertId);
                log(chalk.yellow(data.affectedRows + " record created"));

            });
        } 
        else 
        {
            req.session.return_to = '/form';
            res.redirect('/login');
        }

    }
}