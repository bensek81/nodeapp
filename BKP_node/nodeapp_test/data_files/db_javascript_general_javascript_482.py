==============================
 angular select change  
==============================
<mat-select (selectionChange)="doSomething($event)"> 
<select [ngModel]="selectedItem" (ngModelChange)="onChange($event)"> onChange(newValue) {     console.log(newValue);     this.selectedItem = newValue;  // don't forget to update the model here     // ... do other stuff here ... }
<select (change)="onChange($event.target.value)">     <option *ngFor="let i of devices">{{i}}</option> </select>  onChange(deviceValue) {     console.log(deviceValue); } 
<select (change)="onChange($event.target.value)">     <option *ngFor="let i of devices">{{i}}</option> </select>  onChange(deviceValue) {     console.log(deviceValue); }
-------------For Two Way Data Binding----------------- <select [ngModel]="selectedDevice" (ngModelChange)="onChange($event)" name="deviceText">     <option [value]="i" *ngFor="let i of devices">{{i}}</option> </select>  onChange(event){ selectedDevice=event;   -----   ----- }
  
==============================
482 at  Tue Oct 12 2021 13:26:51 GMT+0100 (GMT+01:00)
==============================
