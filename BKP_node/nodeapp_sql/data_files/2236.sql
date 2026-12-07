2236

Tue Oct 12 2021 10:57:23 GMT+0100 (GMT+01:00)

 mysql kill

SELECT
  CONCAT('KILL ', id, ';') AS IDs
FROM
  information_schema.processlist
WHERE
  TIME > 10
  AND command = "sleep" mysql >
SELECT
  GROUP_CONCAT(CONCAT('KILL ', id, ';') SEPARATOR ' ')
FROM
  information_schema.processlist
WHERE
  user <> 'system user';

