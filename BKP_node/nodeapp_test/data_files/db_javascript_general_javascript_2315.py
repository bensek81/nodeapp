==============================
 javascript get css variable  
==============================
var root = document.querySelector(':root'); root.style.setProperty('--variable', 'lightblue'); /or/ root.style.setProperty('--variable', myColor); 
let docStyle = getComputedStyle(document.documentElement);  //get variable let myVarVal docStyle.getPropertyValue('--my-variable-name');  //set variable docStyle.setProperty('--my-variable-name', '#fff');
document.documentElement.style.setProperty("--main-background-color", "green");
document.documentElement.style.cssText = "--tab-count: 3"; /or/ document.documentElement.style.setProperty("--tab-count", 5); /or/ document.documentElement.setAttribute("style", "--tab-count: 5");
document.documentElement.setAttribute("style", "--main-background-color: green");
document.documentElement.style.setProperty("--main-background-color", "green"); 
  
==============================
2315 at  Tue Oct 12 2021 13:30:04 GMT+0100 (GMT+01:00)
==============================
