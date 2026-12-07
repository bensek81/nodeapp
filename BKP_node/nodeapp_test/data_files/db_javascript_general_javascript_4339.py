==============================
 select onchange pass option value in angular 6  
==============================
<select (change)="onChange($event.target.value)">     <option *ngFor="let i of devices">{{i}}</option> </select>  onChange(deviceValue) {     console.log(deviceValue); }
  
==============================
4339 at  Tue Oct 12 2021 13:33:30 GMT+0100 (GMT+01:00)
==============================
