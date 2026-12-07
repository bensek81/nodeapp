==============================
 frameworks  nodejs  how to read file extension in a folder in node js  
==============================
fs.readdir('./', (err, files) => {
        files.forEach(file => {
        //   console.log(file);
         // read extension
          const extension = file.split(".").pop();
          });
      })  
==============================
299 at  Thu Oct 14 2021 20:40:33 GMT+0100 (GMT+01:00)
==============================
