4699

Tue Oct 12 2021 11:01:34 GMT+0100 (GMT+01:00)

 where case insensitive mysql

SELECT
  *
FROM
  ` table `
WHERE
  LOWER(` Value `) = LOWER("THE_VALUE")

