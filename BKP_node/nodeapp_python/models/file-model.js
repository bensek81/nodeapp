var db = require('../database');

function storeData(data)
    {
        var sql = "insert into general_python(title,description) values ('" + data.title + "','" + data.description +"');";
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
        var sql = "update general_python set general_python.title='"+ data.title + "', general_python.description = '" + data.description +"' where general_python.id = " + data.id +";";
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
        var sql = 'SELECT id, title FROM db_python.general_python LIMIT 500';
        db.query(sql, function(err, data, fields) {
            if (err) throw err;
            return callback(data);
        });
    },
    storeData: function(inputData, callback) {
        console.log('inputData');
        console.dir(inputData);
        var sql = 'INSERT INTO db_python.general_python SET ?';
        db.query(sql, inputData, function(err, data) {
            if (err) throw err;
            return callback(data);
        });
    }

}