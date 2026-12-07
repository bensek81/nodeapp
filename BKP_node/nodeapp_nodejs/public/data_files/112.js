112

Thu Oct 14 2021 19:39:56 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  create directory when writing to file in nodejs

fs.mkdir now accepts a {
    recursive: true
}
option like so:

    // Creates /tmp/a/apple, regardless of whether `/tmp` and /tmp/a exist.
    fs.mkdir('/tmp/a/apple', {
        recursive: true
    }, (err) => {
        if (err) throw err;
    });

