==============================
 javascript months array  
==============================
'use strict';  (function(d){     var mL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];     var mS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];      d.prototype.getLongMonth = d.getLongMonth = function getLongMonth (inMonth) {         return gM.call(this, inMonth, mL);     }      d.prototype.getShortMonth = d.getShortMonth = function getShortMonth (inMonth) {         return gM.call(this, inMonth, mS);     }      function gM(inMonth, arr){         var m;          if(this instanceof d){             m = this.getMonth();         }         else if(typeof inMonth !== 'undefined') {             m = parseInt(inMonth,10) - 1; // Subtract 1 to start January at zero         }          return arr[m];     } })(Date); 
__code-examples__javascript__javascript_months_array__?
'use strict';  (function(d){     var mL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];     var mS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];      d.prototype.getLongMonth = d.getLongMonth = function getLongMonth (inMonth) {         return gM.call(this, inMonth, mL);     }      d.prototype.getShortMonth = d.getShortMonth = function getShortMonth (inMonth) {         return gM.call(this, inMonth, mS);     }      function gM(inMonth, arr){         var m;          if(this instanceof d){             m = this.getMonth();         }         else if(typeof inMonth !== 'undefined') {             m = parseInt(inMonth,10) - 1; // Subtract 1 to start January at zero         }          return arr[m];     } })(Date); 
  
==============================
2471 at  Tue Oct 12 2021 13:30:20 GMT+0100 (GMT+01:00)
==============================
