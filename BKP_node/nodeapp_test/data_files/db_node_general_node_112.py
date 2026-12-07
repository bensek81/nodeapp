==============================
 frameworks  nodejs  create directory when writing to file in nodejs  
==============================
fs.mkdir now accepts a { recursive: true } option like so:

// Creates /tmp/a/apple, regardless of whether `/tmp` and /tmp/a exist.
fs.mkdir('/tmp/a/apple', { recursive: true }, (err) => {
  if (err) throw err;
});  
==============================
112 at  Thu Oct 14 2021 20:39:56 GMT+0100 (GMT+01:00)
==============================
