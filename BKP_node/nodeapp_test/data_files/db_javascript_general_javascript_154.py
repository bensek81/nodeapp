==============================
 JavaScript does not protect the property name hasOwnProperty  
==============================
// hasOwnProperty &ndash; JavaScript does not protect var foo = {     // overriding foo's default hasOwnProperty method     hasOwnProperty: function() {         return false;     },     bar: 'data' }; foo.hasOwnProperty('bar'); // false always  // Hence, to prevent this, use Object.prototype.hasOwnProperty as follows- Object.prototype.hasOwnProperty.call(foo, 'bar'); // true
  
==============================
154 at  Tue Oct 12 2021 13:26:16 GMT+0100 (GMT+01:00)
==============================
