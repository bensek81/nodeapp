==============================
 angular input change event  
==============================
<input type="text" [ngModel]="mymodel" (ngModelChange)="valuechange($event)" /> {{mymodel}}  valuechange(newValue) {   mymodel = newValue;   console.log(newValue) }
import { Component } from '@angular/core';  @Component({   selector: 'my-app',   template: `     <input type="number" [ngModel]="percent" (ngModelChange)="onPercentChange($event)" />   `,   styleUrls: [ './app.component.css' ] }) export class AppComponent  {   percent = 20;    onPercentChange(percent: number) {     console.log('here');        this.percent = percent;   } } 
<input type="radio" (change)="handleChange($event)" />
  
==============================
455 at  Tue Oct 12 2021 13:26:48 GMT+0100 (GMT+01:00)
==============================
