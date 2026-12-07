==============================
 add a route to a buttoin in angular  
==============================
<button type="button" class="btn btn-primary-outline pull-right" (click)="btnClick();"><i class="fa fa-plus"></i> Add</button>      // myComponent.component.ts file  import { Router } from '@angular/router';  constructor(private router: Router) {  } // myComponent.component.thml btnClick= function () {         this.router.navigateByUrl('/user'); }; 
  
==============================
325 at  Tue Oct 12 2021 13:26:35 GMT+0100 (GMT+01:00)
==============================
