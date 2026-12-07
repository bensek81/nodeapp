==============================
 strip html tags javascript  
==============================
var htmlString= "<div>\n <h1>Hello World</h1>\n <p>This is the text that we should get.</p>\n <p>Our Code World &#169; 2017</p>\n </div>";  var stripedHtml = htmlString.replace(/<[^>]+>/g, ''); var decodedStripedHtml = he.decode(stripedHtml);  // Hello World // This is the text that we should get. // Our Code World &#169; 2017 console.log(stripedHtml);  // Hello World // This is the text that we should get. // Our Code World &copy; 2017 console.log(decodedStripedHtml);
let strippedString = originalString.replace(/(<([^>]+)>)/gi, "");
originalString.replaceAll(/(<([^>]+)>)/gi, "")
//remove html tags from a string, leaving only the inner text  function removeHTML(str){       var tmp = document.createElement("DIV");      tmp.innerHTML = str;      return tmp.textContent || tmp.innerText || "";  }  var html = "<div>Yo Yo Ma!</div>";  var onlyText = removeHTML(html); "Yo Yo Ma!"  
function stripHtml(html) {    let tmp = document.createElement("DIV");    tmp.innerHTML = html;    return tmp.textContent || tmp.innerText || ""; } 
  
==============================
4491 at  Tue Oct 12 2021 13:33:45 GMT+0100 (GMT+01:00)
==============================
