2498

Tue Oct 12 2021 10:57:48 GMT+0100 (GMT+01:00)

 mysql update table from select on another table

UPDATE
  TableB
SET
  TableB.value = (
    SELECT
      TableA.value
    FROM
      TableA
    WHERE
      TableA.name = TableB.name
  );

