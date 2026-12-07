1448

Mon Oct 04 2021 19:27:05 GMT+0100 (GMT+01:00)

  code-examples  javascript  js parse string to html elemen  ?

htmlString = "<body><p>Hello World</p></body>"
var parser = new DOMParser();
var doc = parser.parseFromString(htmlString, "text/html") doc.body

