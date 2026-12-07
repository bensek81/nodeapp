531

Tue Oct 12 2021 10:54:28 GMT+0100 (GMT+01:00)

 coalesce for comma separated in sql server

DECLARE @ List VARCHAR(8000)
SELECT
  @ List = COALESCE(@ List + ',', '') + CAST(OfferID AS VARCHAR)
FROM
  Emp
WHERE
  EmpID = 23
SELECT
  @ List

