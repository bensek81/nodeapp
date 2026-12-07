==============================
 angular 10 set error on form controle  
==============================
formData.form.controls['email'].setErrors({'incorrect': true});  // or  this.registerReactiveForm.get('phoneOrEmail').setErrors({'incorrect': true }) // or use markAsTouched method on form controle or markAs.... angular form controle methods formData.form.controls['email'].markAsTouched(); 
  
==============================
423 at  Tue Oct 12 2021 13:26:45 GMT+0100 (GMT+01:00)
==============================
