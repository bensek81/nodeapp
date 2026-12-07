==============================
 error: requires babel "^7.0.0-0", but was loaded with "6.26.3".  
==============================
npm install --save-dev "babel-core@^7.0.0-bridge.0" 
Looks like you need to install babel-core as the docs  suggest: https://jestjs.io/docs/en/getting-started#using-babel  yarn add --dev babel-jest babel-core@^7.0.0-bridge.0 @babel/core regenerator-runtime
  
==============================
1116 at  Tue Oct 12 2021 13:27:57 GMT+0100 (GMT+01:00)
==============================
