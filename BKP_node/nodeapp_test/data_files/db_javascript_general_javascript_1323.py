==============================
 getFormValues  
==============================
 import {   getFormValues,   isDirty,   isPristine,   isValid,   isInvalid } from 'redux-form'  MyComponent = connect(   state => ({     values: getFormValues('myForm')(state),     dirty: isDirty('myForm')(state),     pristine: isPristine('myForm')(state),     valid: isValid('myForm')(state),     invalid: isInvalid('myForm')(state)   }) )(MyComponent) 
  
==============================
1323 at  Tue Oct 12 2021 13:28:22 GMT+0100 (GMT+01:00)
==============================
