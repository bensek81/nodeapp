1539

Mon Oct 04 2021 19:27:18 GMT+0100 (GMT+01:00)

  code-examples  javascript  loopback UserModel.setter.password overwrite  ?

UserModel.setter.password = function(plain) { //var salt = bcrypt.genSaltSync(this.constructor.settings.saltWorkFactor || SALT_WORK_FACTOR);     //this.$password = bcrypt.hashSync(plain, salt);     this.$password = plain; };

