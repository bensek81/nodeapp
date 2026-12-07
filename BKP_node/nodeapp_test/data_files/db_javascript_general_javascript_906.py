==============================
 data binding on checkbox angular  
==============================
<input #saveUserNameCheckBox     id="saveUserNameCheckBox"      type="checkbox"      [checked]="saveUsername"      (change)="onSaveUsernameChanged(saveUserNameCheckBox.checked)" />  //component.ts public saveUsername:boolean;  public onSaveUsernameChanged(value:boolean){     this.saveUsername = value; }
hello="i Dont know anything"
  
==============================
906 at  Tue Oct 12 2021 13:27:36 GMT+0100 (GMT+01:00)
==============================
