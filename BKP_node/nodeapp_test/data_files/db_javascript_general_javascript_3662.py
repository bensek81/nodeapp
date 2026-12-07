==============================
 node execute shell commands  
==============================
const { exec } = require("child_process"); exec("cat index.js", (error, data, getter) => { 	if(error){ 		console.log("error",error.message); 		return; 	} 	if(getter){ 		console.log("data",data); 		return; 	} 	console.log("data",data);  }); 
  
==============================
3662 at  Tue Oct 12 2021 13:32:23 GMT+0100 (GMT+01:00)
==============================
