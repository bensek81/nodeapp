2099

Mon Oct 04 2021 19:28:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  window.onload execute after load page  ?

/* javascript function is executed after 5 seconds page was loaded */
window.onload = function() {
    setTimeout(loadAfterTime, 5000)
};

function loadAfterTime() {
    document.getElementById("menu").style.display = "block";
}
//put your JS code in document.onload = function { 	// the code here will run when all the HTML is loaded (but the css and the images may miss) }  // or in window.onload = function {   // the code here will run when the whole page is loaded (including css and images) }
<
body onload = "script();" > < !--will call the
function script when the body is load-- >

