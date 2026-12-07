==============================
 frameworks  nodejs  how to get a particular line from a file in nodejs  
==============================
$ npm install --save line-reader
lineReader.eachLine('path/to/file', function(line) {
    console.log(line);
    if (line.includes('STOP') {
        return false; // stop reading
    }
});
lineReader.open('/path/to/file', function(reader) {
    if (reader.hasNextLine()) {
        reader.nextLine(function(line) {
            console.log(line);
        });
    }
});
  
==============================
260 at  Thu Oct 14 2021 20:40:29 GMT+0100 (GMT+01:00)
==============================
