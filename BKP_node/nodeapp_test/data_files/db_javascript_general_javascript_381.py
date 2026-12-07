==============================
 adonisjs hook befor save  
==============================
static boot() {   super.boot();   this.addHook('beforeSave', async userInstance => {     ....   }) }
  
==============================
381 at  Tue Oct 12 2021 13:26:40 GMT+0100 (GMT+01:00)
==============================
