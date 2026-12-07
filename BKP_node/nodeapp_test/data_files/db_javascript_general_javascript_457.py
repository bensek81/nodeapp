==============================
 angular input press enter  
==============================
<form [formGroup]="myForm">     <div formArrayName="things">         <div *ngFor="let thing of things.controls; let i=index">             <label [for]="'input' + i">Thing {{i}}:</label>             <input type="text" [formControlName]="i" [name]="'input' + i" [id]="'input' + i" (keyup.enter)=""  />         </div>     </div> </form>
  
==============================
457 at  Tue Oct 12 2021 13:26:48 GMT+0100 (GMT+01:00)
==============================
