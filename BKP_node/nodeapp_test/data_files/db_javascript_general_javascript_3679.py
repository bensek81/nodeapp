==============================
 node js mysql escape string  
==============================
// Escape values:  let escaped = mysql.escape('myString');  // or  mysql.query(   "SELECT * FROM `table` WHERE `str1`=? AND `str2`=?",   ['myString1', 'myString2'],   (err, result)=>{} );  // Escape identifiers:  mysql.query(   "SELECT * FROM ??",	// note the double ?   ['tablename'],   (err, result)=>{} );
  
==============================
3679 at  Tue Oct 12 2021 13:32:25 GMT+0100 (GMT+01:00)
==============================
