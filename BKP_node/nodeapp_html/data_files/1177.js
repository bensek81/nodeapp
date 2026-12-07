1177

Mon Oct 04 2021 19:26:20 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript replace two spaces with one  ?

string = string.replace(/ss+/g, );
var multiSpacesString = "I  have     some big    spaces.";
var singleSpacesString = multiSpacesString.replace(/  +/g, ); //"I have some big spaces."

