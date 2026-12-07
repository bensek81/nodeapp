==============================
 mysql json extract remove quotes  
==============================
select JSON_UNQUOTE(JSON_EXTRACT(base, '$.scope')) as scope from t_name
JSON_UNQUOTE() &ndash; Remove Quotes from a JSON Document in MySQL
  
==============================
3613 at  Tue Oct 12 2021 13:32:18 GMT+0100 (GMT+01:00)
==============================
