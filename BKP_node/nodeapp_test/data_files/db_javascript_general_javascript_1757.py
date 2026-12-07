==============================
 how to make apk react native  
==============================
For windows, gradlew assembleRelease  For Linux, ./gradlew assembleRelease
After run this in cmd  react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res/  cd android && ./gradlew assembleDebug  then you can get apk app/build/outputs/apk/debug/app-debug.apk
 cd android && ./gradlew assembleRelease
npx react-native run-android --variant=release
Prerequisite: ----------------- react-native version > 0.57  How to generate one in 3 steps? ---------------------------------   Step 1: Go to the root of the project in the terminal and run the below command: --------------------------------------------------------------------------------- react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res  Step 2: Go to android directory: ---------------------------------    cd android  Step 3: Now in this android folder, run this command ------------------------------------------------------   ./gradlew assembleDebug    There! you'll find the apk file in the following path: yourProject/android/app/build/outputs/apk/debug/app-debug.apk  Now you have your .apk file generated, install it on your android phone and enjoy!  Thank you.
... android {     ...     defaultConfig { ... }     signingConfigs {         release {             if (project.hasProperty('MYAPP_RELEASE_STORE_FILE')) {                 storeFile file(MYAPP_RELEASE_STORE_FILE)                 storePassword MYAPP_RELEASE_STORE_PASSWORD                 keyAlias MYAPP_RELEASE_KEY_ALIAS                 keyPassword MYAPP_RELEASE_KEY_PASSWORD             }         }     }     buildTypes {         release {             ...             signingConfig signingConfigs.release         }     } } ...
  
==============================
1757 at  Tue Oct 12 2021 13:29:06 GMT+0100 (GMT+01:00)
==============================
