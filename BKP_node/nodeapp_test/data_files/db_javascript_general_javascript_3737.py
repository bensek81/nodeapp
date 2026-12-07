==============================
 npm ERR! code ELIFECYCLE npm ERR! errno 2  
==============================
Step 1: $ npm cache clean --force  Step 2: Delete node_modules by $ rm -rf node_modules package-lock.json folder or delete it manually by going into the directory and right-click > delete / move to trash. Also, delete package-lock.json file too.  Step 3: npm install  To start again, $ npm start  This worked for me. Hopes it works for you too.  PS: If it is still there, kindly check the error it is displaying in red and act accordingly. This error is specific to node.js environment.   A special thanks to - Prakhar Mittal (https://stackoverflow.com/users/9478145/prakhar-mittal)
rm -rf node_modules && rm ./package-lock.json && npm install
rm -rf node_modules && rm ./package-lock.json && npm install 
rm -rf node_modules package-lock.json
  
==============================
3737 at  Tue Oct 12 2021 13:32:30 GMT+0100 (GMT+01:00)
==============================
