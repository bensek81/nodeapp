==============================
 check device in flutter  
==============================
  import 'dart:io' show Platform;      Widget getWidget() {     if (Platform.isAndroid) {       return YOUR_ANDROID_WIDGET;     } else if (Platform.isIOS) {       return YOUR_IOS_WIDGET;     }   }
  
==============================
670 at  Tue Oct 12 2021 13:27:11 GMT+0100 (GMT+01:00)
==============================
