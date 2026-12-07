==============================
 angular detect router change  
==============================
import { Component } from '@angular/core';  import { Router, Event, NavigationStart, NavigationEnd, NavigationError } from '@angular/router';  @Component({     selector: 'app-root',     template: `<router-outlet></router-outlet>` }) export class AppComponent {      constructor(private router: Router) {          this.router.events.subscribe((event: Event) => {             if (event instanceof NavigationStart) {                 // Show loading indicator             }              if (event instanceof NavigationEnd) {                 // Hide loading indicator             }              if (event instanceof NavigationError) {                 // Hide loading indicator                  // Present error to user                 console.log(event.error);             }         });     } }
  
==============================
443 at  Tue Oct 12 2021 13:26:47 GMT+0100 (GMT+01:00)
==============================
