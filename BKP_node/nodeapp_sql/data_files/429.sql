429

Tue Oct 12 2021 10:54:18 GMT+0100 (GMT+01:00)

 bulk kill mysql processlist

mysql >
select
  group_concat(concat('KILL ', id, ';'))
from
  information_schema.processlist
where
  user = 'root'
  and time > 500;
mysql > source / tmp / a.txt;
SELECT
  CONCAT('KILL ', id, ';') AS IDs
FROM
  information_schema.processlist
WHERE
  TIME > 10
  AND command = "sleep"

