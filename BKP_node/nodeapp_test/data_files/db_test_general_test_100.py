==============================
codegrepper node js nodejs fs create file if not exists  
==============================
fs.exists(filename, function(exists) {
  if(exists) {
    // Create a file
            fs.writeFile('<fileName>',<contenet>, callbackFunction)
  }
  else {
    console.log("Deny overwrite existing", filename);
  }
}); 
//function to create file 
javascript write to file 
// writeFile function is defined. 
const fs = require('fs') 
  
// Data which will write in a file. 
let data = "Learning how to write in a file."
  
// Write data in 'Output.txt' . 
fs.writeFile('Output.txt', data, (err) => { 
      
    // In case of a error throw err. 
    if (err) throw err; 
}) 
</script>   
==============================
100 at  Thu Sep 30 2021 11:24:23 GMT+0100 (GMT+01:00)
==============================
