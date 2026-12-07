==============================
 javascript replace multiple spaces with single space  
==============================
string = string.replace(/\s\s+/g, ' ');
var multiSpacesString="I  have     some big    spaces.";  var singleSpacesString=multiSpacesString.replace(/  +/g, ' ');//"I have some big spaces."
  
==============================
2595 at  Tue Oct 12 2021 13:30:32 GMT+0100 (GMT+01:00)
==============================
