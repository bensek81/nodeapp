33

Mon Oct 04 2021 19:23:59 GMT+0100 (GMT+01:00)

  code-examples  javascript  Error during serialization or deserialization using the JSON JavaScriptSerializer. The length of the string exceeds the value set on the maxJsonLength property.  ?

< configuration > < system.web.extensions > < scripting > < webServices > < !--Update this value to change the value to a larger value that can accommodate your JSON strings-- > < jsonSerialization maxJsonLength = "86753090" / > < /webServices>        </scripting > < /system.web.extensions> </configuration >

