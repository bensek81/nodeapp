==============================
 sequelize generate migration  
==============================
npx sequelize-cli migration:generate --name add-title-post-table
queryInterface.createTable(     'Posts',     {         title: {             type: Sequelize.DataTypes.STRING(100),             allowNull: false         }     } );
app.get('/fruit/:fruitName', function(req, res) {     console.log(req.params.fruitName); });
  
==============================
4355 at  Tue Oct 12 2021 13:33:31 GMT+0100 (GMT+01:00)
==============================
