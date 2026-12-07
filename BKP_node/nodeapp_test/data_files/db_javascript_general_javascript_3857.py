==============================
 pipe of date angular  
==============================
       content_copy        {{ dateObj | date }}               // output is 'Jun 15, 2015' {{ dateObj | date:'medium' }}      // output is 'Jun 15, 2015, 9:43:11 PM' {{ dateObj | date:'shortTime' }}   // output is '9:43 PM' {{ dateObj | date:'mm:ss' }}       // output is '43:11'     
import { DatePipe } from '@angular/common' ... constructor(public datepipe: DatePipe){} ... myFunction(){  this.date=new Date();  let latest_date =this.datepipe.transform(this.date, 'yyyy-MM-dd'); }
import { DatePipe } from '@angular/common' ... providers: [DatePipe]
  
==============================
3857 at  Tue Oct 12 2021 13:32:42 GMT+0100 (GMT+01:00)
==============================
