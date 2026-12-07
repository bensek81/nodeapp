1636

Mon Oct 04 2021 19:27:31 GMT+0100 (GMT+01:00)

  code-examples  javascript  nodejs get file size  ?

var fs = require("fs"); //Load the filesystem module var stats = fs.statSync("myfile.txt") var fileSizeInBytes = stats["size"] //Convert the file size to megabytes (optional) var fileSizeInMegabytes = fileSizeInBytes / 1000000.0
var fs = require("fs"); //Load the filesystem module var stats = fs.statSync("myfile.txt") var fileSizeInBytes = stats.size; // Convert the file size to megabytes (optional) var fileSizeInMegabytes = fileSizeInBytes / (1024*1024);

