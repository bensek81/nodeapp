2491

Tue Oct 12 2021 10:57:48 GMT+0100 (GMT+01:00)

 mysql update from n to 100

SET
  @ rank: = 0;
update
  tablename
set
  fieldname = @ rank: = @ rank + 1;
#
OR
UPDATE
  tablename
  JOIN (
    SELECT
      @ rank: = 0
  ) r
SET
  fieldname = @ rank: = @ rank + 1;

