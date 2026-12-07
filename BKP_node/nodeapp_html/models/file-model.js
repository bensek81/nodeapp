var db = require('../database');

function storeData(data)
    {
        var sql = "insert into general_html(title,description) values ('" + data.title + "','" + data.description +"');";
        return db.query(sql, (err, result) =>
        {
            if (err) throw err;
            if (result)
            {
                console.log(data.title + "-" + data.description + "-" + data.id); 
            }    
            return result.insertId;       
        });
        
    }
function updateData(data)
    {
        var sql = "update general_html set general_html.title='"+ data.title + "', general_html.description = '" + data.description +"' where general_html.id = " + data.id +";";
        return db.query(sql, function (err, result) 
        {
            if (err) throw err;
            if (result)
            {
                data.id =result.insertId;
                console.log(data.title + "-" + data.description + "-" + data.id); 

            } 
            return result.changedRows;          
        });
    }


module.exports = {
    readData: function(callback) {
        var sql = 'SELECT id, title FROM db_html.general_html LIMIT 500';
        db.query(sql, function(err, data, fields) {
            if (err) throw err;
            return callback(data);
        });
    },
    storeData: function(inputData, callback) {
        console.log('inputData');
        console.dir(inputData);
        var sql = 'INSERT INTO db_html.general_html SET ?';
        db.query(sql, inputData, function(err, data) {
            if (err) throw err;
            return callback(data);
        });
    }

}