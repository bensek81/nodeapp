==============================
 frameworks  nodejs  path.join nodejs  
==============================
/* The path.join() method joins all given path segments together using
the platform-specific separator as a delimiter, then normalizes the
resulting path. */

path.join('/foo', 'bar', 'baz/asdf', 'quux', '..');
// Returns: '/foo/bar/baz/asdf'

path.join('foo', {}, 'bar');
// Throws 'TypeError: Path must be a string. Received {}'var path = require('path');
var scriptName = path.basename(__filename);  
==============================
853 at  Thu Oct 14 2021 20:42:00 GMT+0100 (GMT+01:00)
==============================
