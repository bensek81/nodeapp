45

Tue Oct 12 2021 10:12:05 GMT+0000 (temps universel coordonné)

 Add [nom] to fillable property to allow mass assignment

// you var are not fillable, you have to set them fillable  protected $fillable = ['var1', 'var2', 'etc'];  //now you can fill your vars
protected $fillable = ['title'];

