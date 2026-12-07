==============================
 react native duplicate resources:  Android  
==============================
rm -rf ./android/app/src/main/res/drawable-*  rm -rf ./android/app/src/main/res/raw  OR  add following code to node_modules/react-native/react.gradle  doLast {   def moveFunc = { resSuffix ->   File originalDir = file("$buildDir/generated/res/react/release/drawable-${resSuffix}");   if (originalDir.exists()) {   File destDir = file("$buildDir/../src/main/res/drawable-${resSuffix}");   ant.move(file: originalDir, tofile: destDir);   }   }   moveFunc.curry("ldpi").call()   moveFunc.curry("mdpi").call()   moveFunc.curry("hdpi").call()   moveFunc.curry("xhdpi").call()   moveFunc.curry("xxhdpi").call()   moveFunc.curry("xxxhdpi").call() }
  
==============================
4017 at  Tue Oct 12 2021 13:32:57 GMT+0100 (GMT+01:00)
==============================
