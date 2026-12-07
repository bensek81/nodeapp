==============================
 run react native app on android device  
==============================
#enable debug mode on yur device  $ adb devices List of devices attached emulator-5554 offline   # Google emulator 14ed2fcc device         # Physical device  $ npx react-native run-android Try: $ react-native run-android --deviceId=14ed2fcc  #use adb reverse $ adb -s <device name> reverse tcp:8081 tcp:8081  NOTE: You can also use the React Native CLI to generate and run a Release build (e.g. npx react-native run-android --variant=release). 
npm install -g ios-deploy # Run on a connected device, e.g. Max's iPhone: react-native run-ios --device "Max's iPhone"
  
==============================
4294 at  Tue Oct 12 2021 13:33:25 GMT+0100 (GMT+01:00)
==============================
