==============================
 select option in reactive forms  
==============================
<select class="custom-select" (change)="changeCity($event)" formControlName="cityName">    <option value="" disabled>Choose your city</option>    <option *ngFor="let city of City" [ngValue]="city">{{city}}</option> </select>
// City Names   City: any = ['Florida', 'South Dakota', 'Tennessee', 'Michigan']
import { Component } from '@angular/core'; import { FormBuilder, Validators } from "@angular/forms";  @Component({   // ... })  export class AppComponent {    constructor(public fb: FormBuilder) { }    /*########### Form ###########*/   registrationForm = this.fb.group({     cityName: ['']   })    onSubmit() {     alert(JSON.stringify(this.registrationForm.value))   }  }
  
==============================
4340 at  Tue Oct 12 2021 13:33:30 GMT+0100 (GMT+01:00)
==============================
