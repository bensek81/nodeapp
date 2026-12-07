var readModel = require('../models/read-model');
var fs = require('fs');
var path = require('path');
var  chalk  = require('chalk');
var config = require('./../config');
var path = require('path');
const log = console.log;

module.exports = {
    send_to_file: function(req, res) {
        const name_file = req.params.name;
        res.sendFile(path.join(__dirname + './../data_files/' + name_file));
    },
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
                    var uniqueFileName = `${config.database.db}_${config.database.table}`+'_'+item.id + ".py";
                    let url_path = path.join(dir, uniqueFileName);
                    log(chalk.yellow('read-controller readData Results Received'));
                    
                    log(chalk.yellow('file ='+url_path + ' exists? :'  + fs.existsSync(url_path)));

                    var txt = "";

                    if (typeof item.description !='undefined') 
                    {
                        txt += '==============================\n'; 
                        txt += item.title + '  \n';
                        txt += '==============================\n'; 

                        txt += item.description + '  \n';
                        txt += '==============================\n'; 
                        txt += item.id + ' at  '+ item.reg_date + '\n'; 
                        txt += '==============================\n';    

                    }

                    if(!fs.existsSync(url_path))
                    {
                        let baseUrl = './../public/data_files/';

                        fs.open(baseUrl + uniqueFileName, 'wx', (err, desc) => {
                            if (!err && desc) {
                                fs.writeFile(desc, txt, (err) => {
                                    // Rest of your code
                                    if (err) throw err;
                                    log(chalk.greenBright('read-controller readData Results Received'));
                                })
                            }
                        })

                        // Write data in 'Output.txt' .
                        //fs.writeFileSync(url_path, data);


                        fs.writeFile(url_path, txt, function(err) {
                            if (err) {
                                return log(chalk.greenBright(err));
                            }
                            log(chalk.greenBright("read-controller readData The file was saved!" + url_path));
                        });


                    }

                    data[index].href_to_file = url_path;

                })

                res.render('crud-table', {
                    fetchData: data
                });
            });
        } else {
            req.session.return_to ='/read';
            res.redirect('/login');
        }

    }
}