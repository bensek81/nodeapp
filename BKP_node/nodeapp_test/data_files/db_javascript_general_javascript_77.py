==============================
 ERROR TypeError: Cannot read property 'setParent' of undefined  
==============================
// make sure you have a similar structure:  //[File.ts]   // FORM   selectedModeFormControl: FormControl;   form: FormGroup;   selectedMode: any;    createForm(): void {     this.selectedModeFormControl = new FormControl('');      this.form = new FormGroup({       selectedMode: this.selectedModeFormControl,     });   }    //[File.html]  <form name="filters" [formGroup]="form">     <input (...) formControlName="selectedMode"> ...  </form>
  
==============================
77 at  Tue Oct 12 2021 13:26:07 GMT+0100 (GMT+01:00)
==============================
