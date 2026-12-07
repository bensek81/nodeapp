4605

Tue Oct 12 2021 11:01:25 GMT+0100 (GMT+01:00)

 update using case in mysql

UPDATE
  ` table `
SET
  ` uid ` = CASE
    WHEN id = 1 THEN 2952
    WHEN id = 2 THEN 4925
    WHEN id = 3 THEN 1592
    ELSE ` uid `
  END
WHERE
  id in (1, 2, 3)

