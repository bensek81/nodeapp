==============================
 placeholder in angular 9 select  
==============================
Set initial value of month = null in the component.ts and add [(ngModel)]="month" in the select tag of component.html.  //component.ts month = null;  //component.html <form  #filter="ngForm" (ngSubmit)="filterta(filter)" style="display: flex;">        <select name="month" [(ngModel)]="month" #month required>                 <option [ngValue]="null" [disabled]="true" >All</option>                 <option value="1">January</option>        </select> </form>
  
==============================
3858 at  Tue Oct 12 2021 13:32:42 GMT+0100 (GMT+01:00)
==============================
