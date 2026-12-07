85

Tue Oct 12 2021 12:26:08 GMT+0000 (temps universel coordonné)

 Error: If ngModel is used within a form tag, either the name attribute must be set or the form       control must be defined as 'standalone' in ngModelOptions.

// If form is used, all the input fields which have [(ngModel)]="" must have  // an attribute name with a value.  <input [(ngModel)]="firstname" name="something">
Example 2: < input[(ngModel)] = "person.myfirstName" [ngModelOptions] = "{standalone: true}" >

