191

Mon Oct 04 2021 19:24:18 GMT+0100 (GMT+01:00)

  code-examples  javascript  angular mat select open programmatically  ?

< mat - form - field appearance = "fill"
class = "myfilter" > < mat - label > Toppings < /mat-label>   <mat-select multiple #filter>     <mat-option *ngFor="let topping of toppingList" [value]="topping">{{topping}}</mat - option > < /mat-select> </mat - form - field > < button mat - raised - button color = "primary"(click) = "filter.open()" > check < /button>

