==============================
codegrepper nodejs how to create a folder using fs in node js  
==============================
var fs = require('fs');
const dir = './database/temp';
if (!fs.existsSync(dir)) {
	fs.mkdirSync(dir, {
		recursive: true
	});
}   
==============================
99 at  Thu Sep 30 2021 11:18:55 GMT+0100 (GMT+01:00)
==============================
