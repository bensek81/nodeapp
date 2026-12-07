==============================
 javascript check if objects are equal  
==============================
const isEqual = (...objects) => objects.every(obj => JSON.stringify(obj) === JSON.stringify(objects[0]));  // Examples isEqual({ foo: 'bar' }, { foo: 'bar' });    // true isEqual({ foo: 'bar' }, { bar: 'foo' });    // false
  
==============================
2139 at  Tue Oct 12 2021 13:29:45 GMT+0100 (GMT+01:00)
==============================
