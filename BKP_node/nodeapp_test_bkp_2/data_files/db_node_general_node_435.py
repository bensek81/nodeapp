==============================
 frameworks  nodejs  node execute shell commands  
==============================
const { exec } = require("child_process");
exec("cat index.js", (error, data, getter) => {
	if(error){
		console.log("error",error.message);
		return;
	}
	if(getter){
		console.log("data",data);
		return;
	}
	console.log("data",data);

});
  
==============================
435 at  Thu Oct 14 2021 20:40:49 GMT+0100 (GMT+01:00)
==============================
