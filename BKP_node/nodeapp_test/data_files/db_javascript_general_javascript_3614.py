==============================
 nangular make window available  
==============================
import { Inject } from '@angular/core'; import { DOCUMENT } from '@angular/common';  export class MyClass {    constructor(@Inject(DOCUMENT) private document: Document) {      this.window = this.document.defaultView;   }    check() {     console.log(this.document);     console.log(this.window);   }  }
  
==============================
3614 at  Tue Oct 12 2021 13:32:18 GMT+0100 (GMT+01:00)
==============================
