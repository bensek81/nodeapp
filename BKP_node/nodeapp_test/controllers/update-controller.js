var updateModel = require('../models/update-model');
var fs = require('fs');
var path = require('path');
var beautify = require('beautify');
var  chalk  = require('chalk');
const log = console.log;

module.exports = {
    editData: function(req, res) {
        if (req.session.loggedinUser) {

            const editId = req.params.id;

            updateModel.editData(editId, function(data) {
            if (!data) { return res.status(404).send('Record not found'); }

                /*CSS/JS/JSON/HTML/XML*/
                data.description = beautify(data.description, {
                    format: 'html'
                });
                /*load the library and ALL languages
                hljs = require('highlight.js');
                data.description = hljs.highlightAuto(data.description).value;
                */

                res.render('crud-form', {
                    editData: data
                });
                log(chalk.yellow(data.affectedRows + " record fetched"));
            });
        } else {
            const editId = req.params.id;
            req.session.return_to ='/edit/'+editId;
            res.redirect('/login');
        }
    },
    updateData: function(req, res) {
        if (req.session.loggedinUser) {
            const inputData = {
                title: req.body.title,
                description: req.body.description,
                link: req.body.link
            };
            const updateId = req.params.id;
            updateModel.updateData(inputData, updateId, function(data) {

                res.redirect('/links/show/' + updateId);
                log(chalk.yellow(data.affectedRows + " record(s) updated"));
            });
        } else {
            req.session.return_to ='/edit/'+updateId;
            res.redirect('/login');
        }
    }
}