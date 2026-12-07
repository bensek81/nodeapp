==============================
 frameworks  nodejs  nodejs fs create file if not exists  
==============================
fs.exists(filename, function(exists) {
  if(exists) {
    // Create a file
  }
  else {
    console.log("Deny overwrite existing", filename);
  }
});  
==============================
742 at  Thu Oct 14 2021 20:41:46 GMT+0100 (GMT+01:00)
==============================
