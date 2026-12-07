==============================
 disable sequelize logging  
==============================
var sequelize = new Sequelize('database', 'username', 'password', {    // disable logging; default: console.log   logging: false  }); 
module.exports = {   development: {     dialect: 'sqlite',     storage: './sqlite.db',     operatorsAliases: 0,   },   test: {     dialect: 'sqlite',     storage: './sqlite.db',     operatorsAliases: 0,   },   production: {     dialect: 'sqlite',     storage: './sqlite.db',     operatorsAliases: 0,     logging: false,   }, }; 
  
==============================
988 at  Tue Oct 12 2021 13:27:44 GMT+0100 (GMT+01:00)
==============================
