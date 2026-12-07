==============================
 js get date day month year  
==============================
var dateObj = new Date(); var month = dateObj.getUTCMonth() + 1; //months from 1-12 var day = dateObj.getUTCDate(); var year = dateObj.getUTCFullYear();  newdate = year + "/" + month + "/" + day; 
let dateObj = new Date();  let myDate = (dateObj.getUTCFullYear()) + "/" + (dateObj.getMonth() + 1)+ "/" + (dateObj.getUTCDate());
const d = new Date();  d.getMonth() + 1;	// Month	[mm]	(1 - 12) d.getDate();		// Day		[dd]	(1 - 31) d.getFullYear();	// Year		[yyyy]
  
==============================
3221 at  Tue Oct 12 2021 13:31:35 GMT+0100 (GMT+01:00)
==============================
