1041

Mon Oct 04 2021 19:25:59 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript get current url  ?

var currentUrl = window.location.href;
window.location.pathname; // Returns path only (/path/example.html) window.location.href;     // Returns full URL (https://example.com/path/example.html) window.location.origin;   // Returns base URL (https://example.com)
var currentLocation = window.location;
window.location.hostname
console.log(window.location.href);
As noted in the comments, the line below works, but it is bugged
for Firefox.document.URL
let location = window.location.href;

