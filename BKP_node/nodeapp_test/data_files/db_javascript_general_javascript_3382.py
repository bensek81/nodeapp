==============================
 js strip tags  
==============================
var htmlString= "<div>\n <h1>Hello World</h1>\n <p>This is the text that we should get.</p>\n <p>Our Code World &#169; 2017</p>\n </div>";  var stripedHtml = htmlString.replace(/<[^>]+>/g, ''); var decodedStripedHtml = he.decode(stripedHtml);  // Hello World // This is the text that we should get. // Our Code World &#169; 2017 console.log(stripedHtml);  // Hello World // This is the text that we should get. // Our Code World &copy; 2017 console.log(decodedStripedHtml);
let strippedString = originalString.replace(/(<([^>]+)>)/gi, "");
originalString.replaceAll(/(<([^>]+)>)/gi, "")
  
==============================
3382 at  Tue Oct 12 2021 13:31:51 GMT+0100 (GMT+01:00)
==============================
