112

Mon Oct 04 2021 19:24:08 GMT+0100 (GMT+01:00)

  code-examples  javascript  Unhandled rejection TypeError: Article.findById is not a function sequelize  ?

/* With Sequelize v5, findById() was replaced by findByPk().  Replace findById using findByPk and everything should work fine. */ // ex: search for known ids Project.findByPk(123).then(project => {   // project will be an instance of Project and stores the content of the table entry   // with id 123. if such an entry is not defined you will get null })

