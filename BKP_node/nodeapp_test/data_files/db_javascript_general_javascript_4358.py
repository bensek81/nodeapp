==============================
 sequelize model default value  
==============================
const Pug = db.define('pugs', {   name: {     type: Sequelize.STRING     allowNull: false // name MUST have a value   },   bio: {     name: Sequelize.TEXT   },   age: {     type: Sequelize.INTEGER,     validate: {       min: 0,       max: 100       // note: many validations need to be defined in the "validate" object       // allowNull is so common that it's the exception     }   },   birthday: {     type: Sequelize.DATE,     defaultValue: Date.now()     // if no birthday is specified when we create the row, it defaults to right now!   },   colors: {     type: Sequelize.ENUM('black', 'fawn')   },   toys: {     type: Sequelize.ARRAY(Sequelize.TEXT)   },   adoptedStatus: {     type: Sequelize.BOOLEAN   } }) 
queryInterface.addColumn('OrderBackups', 'my_column', {   type: Sequelize.INTEGER,   defaultValue: 0 })
  
==============================
4358 at  Tue Oct 12 2021 13:33:32 GMT+0100 (GMT+01:00)
==============================
