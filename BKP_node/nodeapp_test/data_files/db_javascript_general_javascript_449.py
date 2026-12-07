==============================
 angular get current time  
==============================
import { Component } from '@angular/core'; @Component({     selector: 'my-app',     template: `{{ now }}` }) export class AppComponent {     public now: Date = new Date();      constructor() {         setInterval(() => {           this.now = new Date();         }, 1);     } }
  
==============================
449 at  Tue Oct 12 2021 13:26:47 GMT+0100 (GMT+01:00)
==============================
