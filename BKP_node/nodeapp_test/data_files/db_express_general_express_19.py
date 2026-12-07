==============================
express  add express and cors to nodejs app  
==============================
var express = require('express')
var cors = require('cors')
var app = express()

app.use(cors())

app.get('/products/:id', function (req, res, next) {
  res.json({msg: 'This is CORS-enabled for all origins!'})
})

app.listen(80, function () {
  console.log('CORS-enabled web server listening on port 80')
})
/*index.js*/                                                         
const express = require( 'express' );                                                             
const cors = require( 'cors' );
const app = express();                                                                                          const port = 3030;
//cors is enabled through out the entire app                                                                                  
app.use( cors() );
app.get( '/users', (request, response, next) => {                                                                                                                                                                                                                                                                            res.json( { info: 'cors is enabled' } )                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        });
app.listen( port, () => {                                                              
  console.log(`App is running on ${port}`)                                                      
  });  
==============================
19 at  Fri Oct 22 2021 12:15:54 GMT+0100 (GMT+01:00)
==============================
