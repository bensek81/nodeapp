var _beautify = null;
function getBeautify() { if (!_beautify) _beautify = require('beautify'); return _beautify; }
var readModel = require('../models/read-model');
var fs = require('fs');
var path = require('path');

module.exports = {
    readData: function(req, res) {
        if (req.session.loggedinUser) {
            readModel.readData(function(data) {

                data.forEach((item, index) => {

                    /*create dir if not exists*/
                    const dir = path.join(__dirname, '../data_files/');

                    if (!fs.existsSync(dir)) {
                        fs.mkdirSync(dir, {
                            recursive: true
                        });
                    }

                    /*unique file name*/
                    var uniqueFileName = item.id + ".js";
                    let url_path = path.join(dir, uniqueFileName);

                    let data_array = [];

                    data_array.push(item.id);
                    data_array.push(item.reg_date);
                    data_array.push(item.title);
                                        item.description = getBeautify()(item.description, {
                        format: 'js'
                    });
                    /* load the library and ALL languages
                    hljs = require('highlight.js');
                    item.description = hljs.highlightAuto(item.description).value;
                    */
                    data_array.push(item.description);
                    data_array.push(item.link);

                    /*create file if not exists*/
                    // Data which will write in a file.
                    let data = data_array.join('\n\n');

                    const the_path = require('path');

                    const baseUrl = path.join(__dirname, '../public/data_files/');
                if (!fs.existsSync(baseUrl)) { fs.mkdirSync(baseUrl, { recursive: true }); }

                    fs.open(baseUrl + uniqueFileName, 'wx', (err, desc) => {
                        if (!err && desc) {
                            fs.writeFile(desc, data, (err) => {
                                // Rest of your code
                                if (err) throw err;
                                console.log('Results Received');
                            })
                        }
                    })

                    // Write data in 'Output.txt' .
                    //fs.writeFileSync(url_path, data);


                    if (!fs.existsSync(url_path)) fs.writeFile(url_path, data, function(err) {
                        if (err) {
                            return console.log(err);
                        }
                        console.log("The file was saved!");
                    });

                    var myfile = url_path;
                    /*add new element to the object item */
                    item.href_to_file = myfile;
                    //console.log("data index, item");
                    //console.log(index, item);


                })
                res.render('crud-table', {
                    fetchData: data
                });
            });
        } else {
            res.redirect('/login');
        }

    }
}