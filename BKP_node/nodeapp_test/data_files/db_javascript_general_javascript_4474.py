==============================
 storybook absolute paths  
==============================
const path = require('path'); module.exports = {   ...other settings....,    webpackFinal: async (config) => {     config.resolve.modules = [       ...(config.resolve.modules || []),       path.resolve(__dirname, "../src"),     ];      return config;   },  }  // Then add this in your tsconfig.json/jsconfig.json { ......     "compilerOptions": {         .....         "baseUrl": "./src"     } } 
{ ...,  "baseUrl": "./src/", } 
const path = require('path');  module.exports = {   ...other settings....,    webpackFinal: async (config) => {     config.resolve.modules = [       ...(config.resolve.modules || []),       path.resolve(__dirname, "../src"),     ];      return config;   },  } 
  
==============================
4474 at  Tue Oct 12 2021 13:33:43 GMT+0100 (GMT+01:00)
==============================
