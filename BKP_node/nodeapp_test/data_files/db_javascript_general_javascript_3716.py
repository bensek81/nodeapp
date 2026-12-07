==============================
 nodejs get file size  
==============================
var fs = require("fs"); //Load the filesystem module var stats = fs.statSync("myfile.txt") var fileSizeInBytes = stats["size"] //Convert the file size to megabytes (optional) var fileSizeInMegabytes = fileSizeInBytes / 1000000.0
var fs = require("fs"); //Load the filesystem module var stats = fs.statSync("myfile.txt") var fileSizeInBytes = stats.size; // Convert the file size to megabytes (optional) var fileSizeInMegabytes = fileSizeInBytes / (1024*1024); 
  
==============================
3716 at  Tue Oct 12 2021 13:32:28 GMT+0100 (GMT+01:00)
==============================
