==============================
 mouseover angular 6  
==============================
<div (mouseover)="changeText=true" (mouseout)="changeText=false">   <span *ngIf="!changeText">Hide</span>   <span *ngIf="changeText">Show</span> </div> 
  
==============================
3607 at  Tue Oct 12 2021 13:32:17 GMT+0100 (GMT+01:00)
==============================
