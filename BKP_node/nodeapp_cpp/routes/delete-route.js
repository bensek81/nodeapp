var express = require('express');
var deleteController = require('../controllers/delete-controller');
var router = express.Router();
console.log("deleteController");
console.dir(deleteController);
// to delete data 
router.get('/delete/:id', deleteController.deleteData);
module.exports = router;