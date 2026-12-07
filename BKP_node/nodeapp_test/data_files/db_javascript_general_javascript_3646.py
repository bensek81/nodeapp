==============================
 ngfor select angular  
==============================
<select [(ngModel)]="passenger.Title">     <option *ngFor="let title of titleArray" [value]="title.Value">       {{title.Text}}     </option> </select>
  
==============================
3646 at  Tue Oct 12 2021 13:32:21 GMT+0100 (GMT+01:00)
==============================
