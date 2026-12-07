==============================
 angular moment  
==============================
npm install --save moment ... import * as moment from 'moment';
npm install --save moment import * as moment from 'moment'; ... let myMoment: moment.Moment = moment("someDate");
npm install --save moment ngx-moment ... import { MomentModule } from 'ngx-moment';   @NgModule({   imports: [     MomentModule   ] })
moment("20111031", "YYYYMMDD").fromNow(); // 9 years ago moment("20120620", "YYYYMMDD").fromNow(); // 8 years ago moment().startOf('day').fromNow();        // 13 hours ago moment().endOf('day').fromNow();          // in 11 hours moment().startOf('hour').fromNow();       // 4 minutes ago
  
==============================
462 at  Tue Oct 12 2021 13:26:49 GMT+0100 (GMT+01:00)
==============================
