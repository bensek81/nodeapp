404

Mon Oct 04 2021 19:24:41 GMT+0100 (GMT+01:00)

  code-examples  javascript  data binding on checkbox angular  ?

< input #saveUserNameCheckBox id = "saveUserNameCheckBox"
type = "checkbox" [checked] = "saveUsername"(change) = "onSaveUsernameChanged(saveUserNameCheckBox.checked)" / > //component.ts public saveUsername:boolean;  public onSaveUsernameChanged(value:boolean){     this.saveUsername = value; }
    hello = "i Dont know anything"

