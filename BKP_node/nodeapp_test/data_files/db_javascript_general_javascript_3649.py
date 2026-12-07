==============================
 ngmodel change  
==============================
<select [ngModel]="selectedItem" (ngModelChange)="onChange($event)"> onChange(newValue) {     console.log(newValue);     this.selectedItem = newValue;  // don't forget to update the model here     // ... do other stuff here ... }
<input type="checkbox"  (ngModelChange)="myModel=$event" [ngModel]="mymodel">
<select [(ngModel)]="selectedItem" (ngModelChange)="onChange($event)"> 
<select [ngModel]="selectedItem" (ngModelChange)="onChange($event)"> 
<select [(ngModel)]="selectedItem" #item (change)="onChange(item.value)"> 
onChange(newValue) {     console.log(newValue);     this.selectedItem = newValue;  // don't forget to update the model here     // ... do other stuff here ... } 
  
==============================
3649 at  Tue Oct 12 2021 13:32:21 GMT+0100 (GMT+01:00)
==============================
