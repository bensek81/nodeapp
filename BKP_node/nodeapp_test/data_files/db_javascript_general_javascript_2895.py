==============================
 jquery element css  
==============================
$('#element').css('display', 'block'); /* Single style */ $('#element').css({'display': 'block', 'background-color' : '#2ECC40'}); /* Multiple style */ 
//Set one style attribute $('#element').css('display', 'block'); //Set multiple style attributes $('#element').css({'display': 'block', 'background-color' : '#2ECC40'}); /* Multiple style *
Syntax: $(selector).css(property-name:property-value);  Example: $('.bodytext').css('color':'red');
-------------------------------------------------------------- Method: 	const element = $("#element") 	function update_change_css(field, val) 	{ 		element.css(field, val) 	}    Usage: 	const element = $("#element") 	function update_change_css(field, val) 	{ 		element.css(field, val) 	}  	update_change_css("display", "block") 	update_change_css("background-color", "red") 	update_change_css("width", "100%") 	update_change_css("color", "aqua") -------------------------------------------------------------- OR -------------------------------------------------------------- Method: 	$('#element').css("property", "property value")    Usage: 	$('#element').css("color", "red") 	$('#element').css("background-color", "blue") 	$('#element').css("font-size", "30px") -------------------------------------------------------------- OR -------------------------------------------------------------- Method: 	const element = $("#element") 	function update_change_css(val) 	{ 		element.css("color", val) 	}    Usage: 	const element = $("#element") 	function update_change_css(val) 	{ 		element.css("color", val) 	}  	update_change_css("black") 	update_change_css("red") 	update_change_css("blue") 	update_change_css("aqua") --------------------------------------------------------------
  
==============================
2895 at  Tue Oct 12 2021 13:31:02 GMT+0100 (GMT+01:00)
==============================
