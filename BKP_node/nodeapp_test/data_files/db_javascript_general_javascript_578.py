==============================
 build apk react native  
==============================
For windows, gradlew assembleRelease  For Linux, ./gradlew assembleRelease
After run this in cmd  react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res/  cd android && ./gradlew assembleDebug  then you can get apk app/build/outputs/apk/debug/app-debug.apk
cd android ./gradlew assembleRelease
 cd android && ./gradlew assembleRelease
Place your terminal directory to android using:  cd android )================ For Windows,    gradlew assembleRelease )=================  )================= For Linux and Mac OSX:  ./gradlew assembleRelease )==================
Before uploading the release build to the Play Store,  make sure you test it thoroughly.   mkdir -p android/app/src/main/assets react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res react-native run-android --variant=release  Export Apk - cd android && ./gradlew bundleRelease -x bundleReleaseJsAndAssets  - Your AAB BUNDLE will be present in the folder <project>/android/app/build/outputs/bundle/release
  
==============================
578 at  Tue Oct 12 2021 13:27:01 GMT+0100 (GMT+01:00)
==============================
