154

Tue Oct 12 2021 12:26:16 GMT+0000 (temps universel coordonné)

 JavaScript does not protect the property name hasOwnProperty

// hasOwnProperty &ndash; JavaScript does not protect var foo = {     // overriding foo's default hasOwnProperty method     hasOwnProperty: function() {         return false;     },     bar: 'data' }; foo.hasOwnProperty('bar'); // false always  // Hence, to prevent this, use Object.prototype.hasOwnProperty as follows- Object.prototype.hasOwnProperty.call(foo, 'bar'); // true

