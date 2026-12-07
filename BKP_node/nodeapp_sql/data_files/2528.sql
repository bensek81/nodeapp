2528

Tue Oct 12 2021 10:57:51 GMT+0100 (GMT+01:00)

 mysql where value is null

SELECT
  *
FROM
  contacts
WHERE
  last_name IS NULL;
SELECT
  *
from
  TABLE
where
  CODE IS NULL
  OR CODE ! = 'C'
SELECT
  contactname,
  IFNULL(bizphone, homephone) phone
FROM
  contacts;
UPDATE
  table
SET
  field = NULL
WHERE
  something = something

