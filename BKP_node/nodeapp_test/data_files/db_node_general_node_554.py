==============================
 frameworks  nodejs  node js mysql escape string  
==============================
// Escape values:

let escaped = mysql.escape('myString');

// or

mysql.query(
  "SELECT * FROM `table` WHERE `str1`=? AND `str2`=?",
  ['myString1', 'myString2'],
  (err, result)=>{}
);

// Escape identifiers:

mysql.query(
  "SELECT * FROM ??",	// note the double ?
  ['tablename'],
  (err, result)=>{}
);  
==============================
554 at  Thu Oct 14 2021 20:41:14 GMT+0100 (GMT+01:00)
==============================
