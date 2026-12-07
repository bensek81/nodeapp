1668

Mon Oct 04 2021 19:27:35 GMT+0100 (GMT+01:00)

  code-examples  javascript  nuxt  it will not be used for @babel/plugin-proposal-private-property-in-object since the "loose"  ?

// Open the nuxt.config.js file that you just created. Edit the file // with the following:  export default {   build: {     babel: {       "presets": [         [           "@babel/preset-env",           {             targets: {               esmodules: true             },             "loose": true,             "shippedProposals": true           }         ]       ]     },   } }

