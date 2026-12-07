var updateModel = require('../models/update-model');
var fs = require('fs');
var path = require('path');
var beautify = require('beautify');

module.exports = {
    editData: function(req, res) {
        const editId = req.params.id;
        updateModel.editData(editId, function(data) {
            if (!data) { return res.status(404).send('Record not found'); }
            console.log("data.description editData update-ctrl");
            console.dir(data.description);
            /*CSS/JS/JSON/HTML/XML*/
            data.description = beautify(data.description, {
                format: 'html'
            });
            /*load the library and ALL languages
            hljs = require('highlight.js');
            data.description = hljs.highlightAuto(data.description).value;
            */
            console.log("data.description editData after modif");
            console.dir(data.description);

            res.render('crud-form', {
                editData: data
            });
            console.log(data.affectedRows + " record fetched");
        });
    },
    updateData: function(req, res) {
        const inputData = {
            email: req.body.email_address,
            title: req.body.title,
            description: req.body.description,
            link: req.body.link
        };
        const updateId = req.params.id;
        updateModel.updateData(inputData, updateId, function(data) {
            res.redirect('/crud/read');
            console.log(data.affectedRows + " record(s) updated");
        });
    }
}