==============================
 session storage  
==============================
// Save data to sessionStorage sessionStorage.setItem('key', 'value');  // Get saved data from sessionStorage let data = sessionStorage.getItem('key');  // Remove saved data from sessionStorage sessionStorage.removeItem('key');  // Remove all saved data from sessionStorage sessionStorage.clear(); 
	var setsession = window.sessionStorage.setItem("animals", "cat"); 	var getsession = window.sessionStorage.getItem("animals"); 	console.log(getsession);
sessionStorage is like localStorage except that it is cleared when the page session ends meaning when you close  your chrome tab or any other browser tab  usage methods  // Save data to sessionStorage sessionStorage.setItem('key', 'value');  // Get saved data from sessionStorage let data = sessionStorage.getItem('key');  // Remove saved data from sessionStorage sessionStorage.removeItem('key');  // Remove all saved data from sessionStorage sessionStorage.clear();
sessionStorage is like localStorage except that it is cleared when the page session ends  		&mdash; that is, when the page is closed.    	
  
==============================
4368 at  Tue Oct 12 2021 13:33:33 GMT+0100 (GMT+01:00)
==============================
