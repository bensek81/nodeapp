==============================
 js urlencode  
==============================
var url = encodeURIComponent('url');
/* There are 11 characters which are not encoded by encodeURI,  but encoded by encodeURIComponent. */  encodeURI("test uri");  // "test uri" encodeURI("test uri");  // "test uri"  encodeURI("test uri/with a slash");  // "test uri/with a slash" encodeURIComponent("test uri/with a slash");  // "test uri/with a slash"
var myUrl = "http://www.image.com/?username=unknown&password=unknown"; var encodedURL= "http://www.foobar.com/foo?imageurl=" + encodeURIComponent(myUrl); 
var set1 = ";,/?:@&=+$";  // Reserved Characters var set2 = "-_.!~*'()";   // Unescaped Characters var set3 = "#";           // Number Sign var set4 = "ABC abc 123"; // Alphanumeric Characters + Space  console.log(encodeURI(set1)); // ;,/?:@&=+$ console.log(encodeURI(set2)); // -_.!~*'() console.log(encodeURI(set3)); // # console.log(encodeURI(set4)); // ABC abc 123 (the space gets encoded as  )  console.log(encodeURIComponent(set1)); // ;,/?:@&=+$ console.log(encodeURIComponent(set2)); // -_.!~*'() console.log(encodeURIComponent(set3)); // # console.log(encodeURIComponent(set4)); // ABC abc 123 (the space gets encoded as  )  
var encodeURI = encodeURIComponent("&")
# -r enable raw output  jq -r .[0].string FILE.json
  
==============================
3403 at  Tue Oct 12 2021 13:31:53 GMT+0100 (GMT+01:00)
==============================
