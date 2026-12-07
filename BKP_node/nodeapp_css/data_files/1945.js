1945

Mon Oct 04 2021 19:28:11 GMT+0100 (GMT+01:00)

  code-examples  javascript  site:stackoverflow.com javascript replace multiple spaces with single space  ?

var multiSpacesString = "I  have     some big    spaces.";
var singleSpacesString = multiSpacesString.replace(/  +/g, ); //"I have some big spaces."

