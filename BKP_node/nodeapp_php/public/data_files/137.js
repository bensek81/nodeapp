137

Tue Oct 12 2021 10:12:15 GMT+0000 (temps universel coordonné)

 Function create function() is deprecated in

//From create_function( '$caps', "return '$caps';" );  //To function($caps) {return $caps;}
//change create_function to anonymous like so: //change: $square = create_function('$x', 'return pow($x,2);'); //to: $square = function($x){ 	return pow($x,2); };

