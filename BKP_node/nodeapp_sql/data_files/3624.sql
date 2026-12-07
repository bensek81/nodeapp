3624

Tue Oct 12 2021 10:59:44 GMT+0100 (GMT+01:00)

 sequelize migration default value

queryInterface.addColumn('OrderBackups', 'my_column', {   type: Sequelize.INTEGER,   defaultValue: 0 })
queryInterface.addColumn('My_table', 'my_column', {   type: Sequelize.INTEGER,   defaultValue: 0 })
await queryInterface.addColumn('my_list', 'is_deleted', {   type: Sequelize.BOOLEAN,   defaultValue: false });

