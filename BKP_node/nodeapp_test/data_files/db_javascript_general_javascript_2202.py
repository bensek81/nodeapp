==============================
 javascript date difference in months  
==============================
function monthDiff(d1, d2) {     var months;     months = (d2.getFullYear() - d1.getFullYear()) * 12;     months -= d1.getMonth();     months += d2.getMonth();     return months <= 0 ? 0 : months; }
  
==============================
2202 at  Tue Oct 12 2021 13:29:51 GMT+0100 (GMT+01:00)
==============================
