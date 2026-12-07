==============================
 regex special characters javascript  
==============================
var regex = /^[a-zA-Z0-9!@#\$%\^\&*\)\(+=._-]+$/g
function escapeRegExp(input) { 	const source = typeof input === 'string' || input instanceof String ? input : ''; 	return source.replace(/[-[/\]{}()*+?.,\\^$|#\s]/g, '\\$&'); } 
// Tests website Regular Expression against document.location (current page url) if (/^https\:\/\/example\.com\/$/.exec(document.location)){ 	console.log("Look mam, I can regex!"); }
var format = /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/; //            ^                                       ^    document.write(format.test("My@string-with(some%text)") + "<br/>"); document.write(format.test("My string with spaces") + "<br/>"); document.write(format.test("MyStringContainingNoSpecialChars"));
  
==============================
4176 at  Tue Oct 12 2021 13:33:14 GMT+0100 (GMT+01:00)
==============================
