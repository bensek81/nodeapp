32

Tue Oct 12 2021 12:00:22 GMT+0000 (temps universel coordonné)

 Access denied finding property "camera.aux.packagelist"

// I have to face the same issue in MI A1 device but not using this library. // My solution is to use the below code in your manifest  <application> <uses-library android:name="org.apache.http.legacy" android:required="false"/> </application>  // It was solved my Access denied finding property "camera.aux.packagelist" issue.

