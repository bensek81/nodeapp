==============================
 angular 11 on hover  
==============================
<div (mouseover)="changeText=true" (mouseout)="changeText=false">
  <span *ngIf="changeText">Show</span>
  <span *ngIf="!changeText">Hide</span>
  
==============================
424 at  Tue Oct 12 2021 13:26:45 GMT+0100 (GMT+01:00)
==============================
