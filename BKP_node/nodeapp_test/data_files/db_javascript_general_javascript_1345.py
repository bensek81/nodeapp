==============================
 get current url angular  
==============================
import { ActivatedRoute, Params } from '@angular/router';  @Component(...) export class MyComponent implements OnInit {    constructor (private activatedRoute: ActivatedRoute){}        ngOnInit() {     this.activatedRoute.params.subscribe((params: Params) => {       if (params.myParam){         // Do something       }     });    } } 
import { Component } from '@angular/core'; import { Router } from '@angular/router';  @Component({     template: 'The href is: {{href}}'     /*     Other component settings     */ }) export class Component {     public href: string = "";      constructor(private router: Router) {}      ngOnInit() {         this.href = this.router.url;         console.log(this.router.url);     } }
  
==============================
1345 at  Tue Oct 12 2021 13:28:25 GMT+0100 (GMT+01:00)
==============================
