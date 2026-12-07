==============================
 javascript pad number with leading zeros  
==============================
function padLeadingZeros(num, size) {      var s = num+"";      while (s.length < size) s = "0" + s;      return s;  }  padLeadingZeros(57, 3);// "057"  padLeadingZeros(57, 4); //"0057"
  
==============================
2492 at  Tue Oct 12 2021 13:30:22 GMT+0100 (GMT+01:00)
==============================
