==============================
 javascript strip html tags from string  
==============================
var htmlString= "<div>\n <h1>Hello World</h1>\n <p>This is the text that we should get.</p>\n <p>Our Code World &#169; 2017</p>\n </div>";  var stripedHtml = htmlString.replace(/<[^>]+>/g, ''); var decodedStripedHtml = he.decode(stripedHtml);  // Hello World // This is the text that we should get. // Our Code World &#169; 2017 console.log(stripedHtml);  // Hello World // This is the text that we should get. // Our Code World &copy; 2017 console.log(decodedStripedHtml);
let strippedString = originalString.replace(/(<([^>]+)>)/gi, "");
originalString.replaceAll(/(<([^>]+)>)/gi, "")
function stripHtml(html) {    let tmp = document.createElement("DIV");    tmp.innerHTML = html;    return tmp.textContent || tmp.innerText || ""; } 
var myString = "<table><tr><td>Some text ...<a href='#'>label...</a></td></tr></table"; myString += "<table><tr><td>Some text ...<a href='#'>label...</a></td></tr></table"; myString += "<table><tr><td>Some text ...<a href='#'>label...</a></td></tr></table";  console.log(myString);  var anchorTagsRemoved = myString.replace(/<a.*>.*?<\/a>/ig,''); console.log(anchorTagsRemoved);
  
==============================
2692 at  Tue Oct 12 2021 13:30:42 GMT+0100 (GMT+01:00)
==============================
