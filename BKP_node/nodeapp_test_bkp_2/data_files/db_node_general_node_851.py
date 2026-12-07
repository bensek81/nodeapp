==============================
 frameworks  nodejs  path.basename nodejs  
==============================
/* The path.basename() method returns the last portion of a path,
similar to the Unix basename command. Trailing directory separators
are ignored, see path.sep. */

path.basename('/foo/bar/baz/asdf/quux.html');
// Returns: 'quux.html'

path.basename('/foo/bar/baz/asdf/quux.html', '.html');
// Returns: 'quux'  
==============================
851 at  Thu Oct 14 2021 20:42:00 GMT+0100 (GMT+01:00)
==============================
