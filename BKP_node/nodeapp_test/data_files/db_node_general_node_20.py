==============================
 frameworks  nodejs  File type node js  
==============================
const FileType = require('file-type');

(async () => {
	console.log(await FileType.fromFile('Unicorn.png'));
	//=> {ext: 'png', mime: 'image/png'}
})();  
==============================
20 at  Thu Oct 14 2021 20:39:43 GMT+0100 (GMT+01:00)
==============================
