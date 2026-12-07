==============================
 javascript  urlsearchparams to string  
==============================
let params = new URLSearchParams('foo=2'); // "location.search" to read from URL  params.append('bar', 4);                   //Add a bar parameter. console.log(params.toString());            //Prints 'foo=2&bar=4'  location.search = params.toString();       // write changes to URL 
  
==============================
2050 at  Tue Oct 12 2021 13:29:36 GMT+0100 (GMT+01:00)
==============================
