var updateModel = require('../models/update-model');
var fs = require('fs');
var path = require('path');
var beautify = require('beautify');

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
                console.log(data.affectedRows + " record fetched");
            });
        } else {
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
                console.log(data.affectedRows + " record(s) updated");
            });
        } else {
            res.redirect('/login');
        }
    }
}