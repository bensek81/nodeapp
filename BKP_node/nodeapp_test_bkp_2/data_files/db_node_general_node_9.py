==============================
 frameworks  nodejs  “new Set” is returning an empty set in nodejs  
==============================
Instead of:
const set = new Set(['foo', 'bar', 'baz', 'foo']); // Set(3) { 'foo', 'bar', 'baz' }
const result = [...set] // []

Do:
const set = new Set(['foo', 'bar', 'baz', 'foo']); // Set(3) { 'foo', 'bar', 'baz' }
const result = Array.from(set) // ['foo', 'bar', 'baz']  
==============================
9 at  Thu Oct 14 2021 20:39:41 GMT+0100 (GMT+01:00)
==============================
