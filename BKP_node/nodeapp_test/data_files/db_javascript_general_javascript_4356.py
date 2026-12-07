==============================
 sequelize limit  
==============================
const Op = Sequelize.Op;  app.get('/notes/search', function(req, res) {   Note.findAll({     limit: 2,     where: {       tag: {         [Op.or]: [].concat(req.query.tag)       }     }   }).then(notes => res.json(notes)); }); 
const Sequelize = require('sequelize'); const Op = Sequelize.Op;  let data: Array<any> = await MyDataSequelizeAccess.findAll({   where: {     name: {       [Op.like]: '%Bob%'     }   } }); 
yourTableModel.findAll({   //optional filters   where: {},   raw: true, })
  exports.getMinPrice = () => Item.findAll({    attributes: [[sequelize.fn('min', sequelize.col('price')), 'minPrice']],  });
  
==============================
4356 at  Tue Oct 12 2021 13:33:31 GMT+0100 (GMT+01:00)
==============================
