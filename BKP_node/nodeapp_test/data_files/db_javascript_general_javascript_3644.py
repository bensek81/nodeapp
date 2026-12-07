==============================
 ngfor object  
==============================
<div *ngFor="let item of testObject | keyvalue">     Key: <b>{{item.key}}</b> and Value: <b>{{item.value}}</b> </div>
// In your ts file Object = Object;  // then in the template:  <div *ngFor="let key of Object.keys(objs)">    my key: {{key}}    my object {{objs[key] | json}} <!-- hier I could use ngFor again with Object.keys(objs[key]) --> </div> 
@Component({   selector: 'app-myview',   template: `<div *ngFor="let key of objectKeys(items)">{{key + ' : ' + items[key]}}</div>` })  export class MyComponent {   objectKeys = Object.keys;   items = { keyOne: 'value 1', keyTwo: 'value 2', keyThree: 'value 3' };   constructor(){} }
  
==============================
3644 at  Tue Oct 12 2021 13:32:21 GMT+0100 (GMT+01:00)
==============================
