==============================
 frameworks  nodejs  how to create a folder using fs in node js  
==============================
var fs = require('fs');

const dir = './database/temp';
if (!fs.existsSync(dir)) {
	fs.mkdirSync(dir, {
		recursive: true
	});
}var fs = require('fs');
var dir = './tmp';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir);
}

// or if complains about existence and nesting doesn't matter:

var shell = require('shelljs');
shell.mkdir('-p', 'root/parent/tmp');//Include fs module
const fs = require('fs');

const dir = './dir'
fs.mkdir(dir);const fs = require("fs");

if (!fs.existsSync(dirName)) fs.mkdirSync(dirName, { recursive: true });
  
==============================
236 at  Thu Oct 14 2021 20:40:26 GMT+0100 (GMT+01:00)
==============================
