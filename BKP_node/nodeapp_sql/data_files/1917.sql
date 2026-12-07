1917

Tue Oct 12 2021 10:56:49 GMT+0100 (GMT+01:00)

 mysql add days to date

UPDATE
  classes
SET
  ` date ` = DATE_ADD(` date `, INTERVAL 2 DAY)
WHERE
  id = 161
UPDATE
  classes
SET
  ` date ` = DATE_ADD(` date `, INTERVAL 2 DAY)
WHERE
  ` id ` = 161;

