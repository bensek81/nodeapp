==============================
 how to change a css variable with javascript  
==============================
var root = document.querySelector(':root'); root.style.setProperty('--variable', 'lightblue'); /or/ root.style.setProperty('--variable', myColor); 
document.documentElement.setAttribute("style", "--main-background-color: green");
document.documentElement.style.setProperty("--main-background-color", "green"); 
let root = document.documentElement;  root.addEventListener("mousemove", e => {   root.style.setProperty('--mouse-x', e.clientX + "px");   root.style.setProperty('--mouse-y', e.clientY + "px"); });
  
==============================
1559 at  Tue Oct 12 2021 13:28:46 GMT+0100 (GMT+01:00)
==============================
