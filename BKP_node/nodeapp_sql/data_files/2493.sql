2493

Tue Oct 12 2021 10:57:48 GMT+0100 (GMT+01:00)

 mysql update privileges

mysql > REVOKE ALL ON example_database.*
FROM
  'user_name' @ 'host_name';
mysql > GRANT privilege1,
privilege2 ON example_database.* TO 'user_name' @ 'host_name';

