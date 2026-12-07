var linkModel = require('../models/link-model');
var fs = require('fs');
var path = require('path');
var beautify = require('beautify');
var reserved = require('reserved');
const readline = require("readline");


module.exports = {
    showData: function(req, res) {
        const showId = req.params.id;
        linkModel.showData(showId, function(data) {
            if (!data) { return res.status(404).send('Record not found'); }

            data.title = data.title.replace(/code-examples/gi, "");
            /* remove space from two side of string */
              
            /*CSS/JS/JSON/HTML/XML*/
            var test = data.description.split(/\n/);
            console.log('avant beautify');
            console.dir(test);
            data.description = data.description.trim();

            data.description = data.description.replace(/s{2,}/g, ' ').trim();
            
            data.description = data.description.replace(/\/\/+/gi, " \n\/\/ ");

            try
            {
                data.description = beautify(data.description, {format: 'html'});
            }
            catch
            {
                data.description = data.description;
            }

            data.description = data.description.trimStart();

            data.description = data.description.trim();

            var test = data.description.split(/\n/);
            console.log('apres beautify');
            console.dir(test);

            //console.log(reserved);
//=> 'abstract', 'arguments', 'boolean', 'break', 'byte', 'case'...

            /*load the library and ALL languages
            hljs = require('highlight.js');
            data.description = hljs.highlightAuto(data.description).value;
            */
            res.render('link-form', {
                showData: data
            });
            console.log(data.affectedRows + " record fetched link controller");
        });
    },
    search_term_Data: function(req, res) {

        const inputData = {
            search_term: req.body.search_term,
            search_keyword: req.body.search_keyword,
            rendu_nbr: req.body.limit_sql
        };
        linkModel.search_term_Data(inputData, function(data) {
            console.log(" records found search_term_Data link controller");
            var data_ids = [];
            var data_temp = [];
            var data_to_send = [{
                selected_link_ids: '',
                keywords_link_vals: data['keywords_vals']
            }];

            data.forEach((item, index) => {
                if (item.best_match > 0) {
                    let data_array = [];
                    data_array.push(item.id);
                    data_ids.push(item.id);
                    data_array.push(item.reg_date);
                    data_array.push(item.title);
                    /*CSS/JS/JSON/HTML/XML*/
                    const beautify = require('beautify');
                    item.description = beautify(item.description, {
                        format: 'js'
                    });
                    /* load the library and ALL languages
                    hljs = require('highlight.js');
                    item.description = hljs.highlightAuto(item.description).value;
                    */
                    data_array.push(item.description);
                    data_array.push(item.link);

                    data_temp.push(data_array.join('\n\n'));

                }

            }) /*end data foreach*/


            if (typeof data_ids !== 'undefined' && data_ids.length > 0) {
                // the array is defined and has no elements
                data_to_send[0].selected_link_ids = data_ids.join(',');
            }

            res.json(data_to_send);
            //res.send(JSON.stringify(data_to_send));
        }); /*linkModel.search_term_Data*/
    } /*search_term_Data*/
}