==============================
 angular ERROR Error: ExpressionChangedAfterItHasBeenCheckedError: Expression has changed after it was checked.  
==============================
 constructor(private ref: ChangeDetectorRef){}    ngAfterContentChecked() {     this.ref.detectChanges();   }
  
==============================
427 at  Tue Oct 12 2021 13:26:45 GMT+0100 (GMT+01:00)
==============================
