==============================
 react native debug apk  
==============================
cd android && gradlew clean && cd .. react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res cd android/ gradlew assembleDebug  (or you can use for release: gradlew assembleRelease) cd android && gradlew clean && gradlew assembleRelease
react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res
native-run.cmd android --app platforms\android\app\build\outputs\apk\debug\app-debug.apk 
__code-examples__javascript__react_native_debug_apk__?
cd android && gradlew clean && cd .. react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res cd android/ gradlew assembleDebug  (or you can use for release: gradlew assembleRelease) cd android && gradlew clean && gradlew assembleRelease
react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res
native-run.cmd android --app platforms\android\app\build\outputs\apk\debug\app-debug.apk 
  
==============================
4014 at  Tue Oct 12 2021 13:32:57 GMT+0100 (GMT+01:00)
==============================
