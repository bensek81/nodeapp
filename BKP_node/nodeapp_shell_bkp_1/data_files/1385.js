1385

Mon Oct 04 2021 19:26:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  js escape url parameter  ?

var myUrl = "http://www.image.com/?username=unknown&password=unknown";
var encodedURL = "http://www.foobar.com/foo?imageurl=" + encodeURIComponent(myUrl);

