==============================
express  express database  
==============================
Some Databases : 

1.https://pouchdb.com/ - Light Weight - Alot of Functions
2.https://dbdb.io/db/nedb - Light Weight - Easy To Use 
3.https://www.mongodb.com/ - Best DB - Complex To Usevar MongoClient = require('mongodb').MongoClient

MongoClient.connect('mongodb://localhost:27017/animals', function (err, client) {
  if (err) throw err

  var db = client.db('animals')

  db.collection('mammals').find().toArray(function (err, result) {
    if (err) throw err

    console.log(result)
  })
})
var mysql = require('mysql')
var connection = mysql.createConnection({
  host: 'localhost',
  user: 'dbuser',
  password: 's3kreee7',
  database: 'my_db'
})

connection.connect()

connection.query('SELECT 1 + 1 AS solution', function (err, rows, fields) {
  if (err) throw err

  console.log('The solution is: ', rows[0].solution)
})

connection.end()
  
==============================
65 at  Fri Oct 22 2021 12:16:00 GMT+0100 (GMT+01:00)
==============================
