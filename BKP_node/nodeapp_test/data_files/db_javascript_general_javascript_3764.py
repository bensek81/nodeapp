==============================
 nuxt  it will not be used for @babel/plugin-proposal-private-property-in-object since the "loose"  
==============================
// Open the nuxt.config.js file that you just created. Edit the file // with the following:  export default {   build: {     babel: {       "presets": [         [           "@babel/preset-env",           {             targets: {               esmodules: true             },             "loose": true,             "shippedProposals": true           }         ]       ]     },   } }
  
==============================
3764 at  Tue Oct 12 2021 13:32:33 GMT+0100 (GMT+01:00)
==============================
