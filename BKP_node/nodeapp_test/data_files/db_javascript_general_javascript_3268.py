==============================
 js location  
==============================
var currentUrl = window.location.href;
// https://example.com:81/path?argument=value#hash  location.href         // https://example.com:81/path?argument=value#fragment location.protocol     // https location.hostname     // example.com location.port         // 81 location.host         // example.com:81 location.pathname     // /path location.search       // ?argument=value       (see URLSearchParams to parse) location.hash         // #hash location.origin       // https://example.com" 
//its actually  window.location.href = "/App/Home" //or window.location.href = "https://www.google.com/"
// Prints complete URL window.location.href    // Prints protocol like http: or https: window.location.protocol    // Prints hostname with port like localhost or localhost:3000 window.location.host    // Prints hostname like localhost or www.example.com window.location.hostname   // Prints port number like 3000 window.location.port    // Prints pathname like /products/search.php window.location.pathname   // Prints query string like ?q=ipad window.location.search   // Prints fragment identifier like #featured window.location.hash
// Let's an <a id="myAnchor" href="https://developer.mozilla.org/en-US/docs/Location.pathname"> element be in the document var anchor = document.getElementById("myAnchor"); var result = anchor.pathname; // Returns:'/en-US/docs/Location.pathname' 
  
==============================
3268 at  Tue Oct 12 2021 13:31:40 GMT+0100 (GMT+01:00)
==============================
