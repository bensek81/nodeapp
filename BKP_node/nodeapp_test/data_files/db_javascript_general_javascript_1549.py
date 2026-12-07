==============================
 how to animate a flash in jquery  
==============================
$("#someElement").fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100);
$(document).ready(() => {  	setInterval(() => {  		$('p').fadeIn();  		$('p').fadeOut();  	}, 500);  }); 
  
==============================
1549 at  Tue Oct 12 2021 13:28:45 GMT+0100 (GMT+01:00)
==============================
