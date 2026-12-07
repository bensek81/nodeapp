28

Mon Oct 04 2021 19:23:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  Error: If ngModel is used within a form tag  ?

// If form is used, all the input fields which have [(ngModel)]="" must have  // an attribute name with a value.  <input [(ngModel)]="firstname" name="something">

