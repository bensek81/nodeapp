==============================
 react ReferenceError: regeneratorRuntime is not defined  
==============================
// yarn add @babel/plugin-transform-runtime --dev // yarn add @babel/runtime  //.babelrc  "plugins": [     ["@babel/plugin-transform-runtime",       {         "regenerator": true       }     ]   ], 
# First install the package yarn add babel-polyfill --dev # or npm add babel-polyfill --dev # Then require it in the angular.json "scripts": ["node_modules/babel-polyfill/dist/polyfill.min.js"]
// In package.json add  { ...   "browserslist": {     "production": [       ">0.2%",       "not dead",       "not op_mini all"     ],     "development": [       "last 1 chrome version",       "last 1 firefox version",       "last 1 safari version"     ]   }   ...
  
==============================
3956 at  Tue Oct 12 2021 13:32:52 GMT+0100 (GMT+01:00)
==============================
