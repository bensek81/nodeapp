==============================
 remove special characters from string javascript  
==============================
var str = "Hello^# World/"; str.replace(/[^a-zA-Z ]/g, ""); // "Hello World"
//You can do it specifying the characters you want to remove: string = string.replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, ''); //Alternatively, to change all characters except numbers and letters, try: string = string.replace(/[^a-zA-Z0-9]/g, '');
var desired = stringToReplace.replace(/[^\w\s]/gi, '')
const str = "abc's test#s"; console.log(str.replace(/[^a-zA-Z ]/g, " "));
  
==============================
4244 at  Tue Oct 12 2021 13:33:21 GMT+0100 (GMT+01:00)
==============================
