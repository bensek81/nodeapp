==============================
 js scrolling in div  
==============================
var divElement = document.getElementById("div"); divElement.scroll({ 	top: divElement.scrollHeight,//scroll to the bottom of the element 	behavior: 'smooth' //auto, smooth, initial, inherit });
1- Actions moveToElement method to scroll down to specific web elements.  Do you know any other way to scroll? 	2- We can use JSExecutor.executescript     method to scrool up and down, or left and right.  	JSExecutor --> executeScript --> scrollBy(0,250); 	JSExecutor --> executeScript --> scrollIntoView(true),                                     WebElementWeWantToScroll; 
  
==============================
3356 at  Tue Oct 12 2021 13:31:49 GMT+0100 (GMT+01:00)
==============================
