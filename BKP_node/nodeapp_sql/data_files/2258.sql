2258

Tue Oct 12 2021 10:57:25 GMT+0100 (GMT+01:00)

 mysql locate

POSITION(substr IN str)
/*return position of substring in string: 0 is no match, 1=start of string*/
SELECT
  LOCATE("world", "hello world");
/*will return position of bob in full_name,  0 means no bob in full_name. 1 means full_name starts with bob */
SELECT
  LOCATE("bob", full_name) as bob_position
from
  users;

