==============================
 angular route change scroll to top  
==============================
RouterModule.forRoot(appRoutes, { scrollPositionRestoration: 'enabled' }) 
import { Component, OnInit } from '@angular/core'; import { Router, NavigationEnd } from '@angular/router';  @Component({     selector: 'my-app',     template: '<ng-content></ng-content>', }) export class MyAppComponent implements OnInit {     constructor(private router: Router) { }      ngOnInit() {         this.router.events.subscribe((evt) => {             if (!(evt instanceof NavigationEnd)) {                 return;             }             window.scrollTo(0, 0)         });     } }
  
==============================
475 at  Tue Oct 12 2021 13:26:50 GMT+0100 (GMT+01:00)
==============================
