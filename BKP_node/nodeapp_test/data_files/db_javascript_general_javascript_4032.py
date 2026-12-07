==============================
 react native network request failed fetch  
==============================
// Add this to info.plist  <key>NSAppTransportSecurity</key> <dict>     <key>NSAllowsArbitraryLoads</key>     <true/> </dict>  // Add this to AndroidManifest.xml <application android:usesCleartextTraffic="true"> </application> 
  
==============================
4032 at  Tue Oct 12 2021 13:32:59 GMT+0100 (GMT+01:00)
==============================
