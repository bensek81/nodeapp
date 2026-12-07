3989

Tue Oct 12 2021 11:00:21 GMT+0100 (GMT+01:00)

 sql like variable

ALTER PROCEDURE < Name > (@ PartialName VARCHAR(50) = NULL)
SELECT
  Name
FROM
  < table >
WHERE
  Name LIKE '%' + LTRIM(RTRIM(@ PartialName)) + '%'

