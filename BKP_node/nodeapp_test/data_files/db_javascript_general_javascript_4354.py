==============================
 sequelize find one  
==============================
const project = await Project.findOne({ where: { title: 'My Title' } }); if (project === null) {   console.log('Not found!'); } else {   console.log(project instanceof Project); // true   console.log(project.title); // 'My Title' } 
// Example const Tokens = db.define('tokens', {     guid: {         type: sequelize.STRING     } }); // The basics of Sequelize Get Where Tokens.findAll({         where: { guid: 'guid12345' }     }).then(tokens => {         console.log(tokens);     }).catch(err => console.log('error: ' + err));; // is equal to >> SELECT * FROM Tokens WHERE guid = 'guid12345'
  exports.getMinPrice = () => Item.findAll({    attributes: [[sequelize.fn('min', sequelize.col('price')), 'minPrice']],  });
Tokens.findAll({         where: { guid: req.query['guid'] }       }).then(tokens => {           console.log(tokens[0]['date'])     }).catch(err => console.log('erro: ' + err));;
  
==============================
4354 at  Tue Oct 12 2021 13:33:31 GMT+0100 (GMT+01:00)
==============================
