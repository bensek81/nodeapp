161

Tue Oct 12 2021 12:00:36 GMT+0000 (temps universel coordonné)

 HTTP FAILED: java.net.UnknownServiceException: CLEARTEXT communication to ztdev.co.za not permitted by network security policy

< ? xml version = "1.0"
encoding = "utf-8" ? > < manifest... > < uses - permission android : name = "android.permission.INTERNET" / > < application...android: usesCleartextTraffic = "true"... > ... < /application> </manifest >
    <
    ? xml version = "1.0"
encoding = "utf-8" ? > < network - security - config > < base - config cleartextTrafficPermitted = "true" / > < /network-security-config>  in manifest  <application         android:usesCleartextTraffic="true"     </application >
    Muito obrigada

