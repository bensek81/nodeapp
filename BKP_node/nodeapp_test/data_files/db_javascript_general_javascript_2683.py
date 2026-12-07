==============================
 javascript string prototype  
==============================
/* String prototype all built-in methods:  * developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String  * -------------------------------------------------------------------------  */  // Example for *extending* the String prototype String.prototype.reduce = function () {      return this.split().reduce(...arguments); }
  
==============================
2683 at  Tue Oct 12 2021 13:30:41 GMT+0100 (GMT+01:00)
==============================
