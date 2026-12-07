==============================
 Using "requireCordovaModule" to load non-cordova module "xcode" is not supported  
==============================
Install xcode: npm i xcode --save-dev Edit the plugin file locally plugins/cordova-plugin-firebase/scripts/ios/helper.js Add var xcode = require("xcode"); on top Then in the same file, just remove this line var xcode = context.requireCordovaModule("xcode");. You must find two occurrence of this line.
  
==============================
289 at  Tue Oct 12 2021 13:26:31 GMT+0100 (GMT+01:00)
==============================
