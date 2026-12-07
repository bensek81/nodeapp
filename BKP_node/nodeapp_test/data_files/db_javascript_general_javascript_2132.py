==============================
 javascript check if element has class  
==============================
if(document.getElementById("myElmentID").classList.contains("hidden")){  // I have the 'hidden' class  }
const element = document.querySelector("#box");  element.classList.contains("active");
document.body.classList.contains('my-class-name')
element.classList.contains(class);
                                     element.classList.contains(className);Code language: CSS (css)
//How to check if class attribute contains something? //https://stackoverflow.com/questions/34992613/how-to-check-if-class-attribute-contains-something //el is the web element if(el.getAttribute("class").split(" ").contains("disabled")) {       //your code }  or   #region HTML Method public static bool hasClass(WebControl element, string strClass) {   return Convert.ToString(element.Attributes["class"]).Split(' ').Contains(strClass); } #endregion
  
==============================
2132 at  Tue Oct 12 2021 13:29:44 GMT+0100 (GMT+01:00)
==============================
