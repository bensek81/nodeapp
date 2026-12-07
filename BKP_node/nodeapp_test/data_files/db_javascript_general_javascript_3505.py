==============================
 loopback UserModel.setter.password overwrite  
==============================
UserModel.setter.password = function(plain) { 	//var salt = bcrypt.genSaltSync(this.constructor.settings.saltWorkFactor || SALT_WORK_FACTOR);     //this.$password = bcrypt.hashSync(plain, salt);     this.$password = plain; };
  
==============================
3505 at  Tue Oct 12 2021 13:32:06 GMT+0100 (GMT+01:00)
==============================
