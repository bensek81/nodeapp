==============================
express  express mounting router  
==============================
var express = require('express')
var router = express.Router()

// middleware that is specific to this router
router.use(function timeLog (req, res, next) {
  console.log('Time: ', Date.now())
  next()
})
// define the home page route
router.get('/', function (req, res) {
  res.send('Birds home page')
})
// define the about route
router.get('/about', function (req, res) {
  res.send('About birds')
})

module.exports = router
app.get(/a/, function (req, res) {
  res.send('/a/')
})
  
==============================
118 at  Fri Oct 22 2021 12:16:05 GMT+0100 (GMT+01:00)
==============================
