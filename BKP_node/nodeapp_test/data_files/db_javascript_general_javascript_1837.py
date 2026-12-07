==============================
 how to set session storage in javascript  
==============================
// Save data to sessionStorage sessionStorage.setItem('key', 'value');  // Get saved data from sessionStorage let data = sessionStorage.getItem('key');  // Remove saved data from sessionStorage sessionStorage.removeItem('key');  // Remove all saved data from sessionStorage sessionStorage.clear(); 
	var setsession = window.sessionStorage.setItem("animals", "cat"); 	var getsession = window.sessionStorage.getItem("animals"); 	console.log(getsession);
//localStorage - stores data with no expiration date. window. sessionStorage - stores data for one session (data is lost when the browser tab is closed) 
  
==============================
1837 at  Tue Oct 12 2021 13:29:14 GMT+0100 (GMT+01:00)
==============================
