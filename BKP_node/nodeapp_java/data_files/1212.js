1212

Mon Oct 04 2021 19:26:26 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript string prototype  ?

/* String prototype all built-in methods:  * developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String  * -------------------------------------------------------------------------  */ // Example for *extending* the String prototype String.prototype.reduce = function () {      return this.split().reduce(...arguments); }

