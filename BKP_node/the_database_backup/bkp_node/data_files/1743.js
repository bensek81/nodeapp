1743

Mon Oct 04 2021 19:27:45 GMT+0100 (GMT+01:00)

  code-examples  javascript  react ReferenceError: regeneratorRuntime is not defined  ?

// yarn add @babel/plugin-transform-runtime --dev // yarn add @babel/runtime  //.babelrc  "plugins": [     ["@babel/plugin-transform-runtime",       {         "regenerator": true       }     ]   ], 
# First install the package yarn add babel - polyfill--dev # or npm add babel - polyfill--dev # Then require it in the angular.json "scripts": ["node_modules/babel-polyfill/dist/polyfill.min.js"]
// In package.json add  { ...   "browserslist": {     "production": [       ">0.2%",       "not dead",       "not op_mini all"     ],     "development": [       "last 1 chrome version",       "last 1 firefox version",       "last 1 safari version"     ]   }   ...

