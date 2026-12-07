1481

Mon Oct 04 2021 19:27:09 GMT+0100 (GMT+01:00)

  code-examples  javascript  js strip tags  ?

var htmlString = "<div> <
    h1 > Hello World < /h1> <
    p > This is the text that we should get. < /p> <
    p > Our Code World© 2017 < /p> <
    /div>";  var stripedHtml = htmlString.replace(/ < [ ^ > ] + > /g, '); var decodedStripedHtml = he.decode(stripedHtml);  / / Hello World // This is the text that we should get. // Our Code World © 2017 console.log(stripedHtml);  // Hello World // This is the text that we should get. // Our Code World © 2017 console.log(decodedStripedHtml);
let strippedString = originalString.replace(/(<([^>]+)>)/gi, "");
originalString.replaceAll(/(<([^>]+)>)/gi, "")

