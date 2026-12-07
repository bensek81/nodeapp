4715

Tue Oct 12 2021 11:01:36 GMT+0100 (GMT+01:00)

 why we use subquery in sql

We use subquery in order to get aggregate value in column without grouping data SUBQUERY IS NESTED QUERY INSIDE A
SELECT
,
  INSERT
  OR
UPDATE
  METHODS.OR INSIDE ANOTHER SUBQUERY
UPDATE
  Book
SET
  note = 'editore: ' + (
    SELECT
      name
    FROM
      Publisher
    WHERE
      Publisher.ID = Book.publisher
  )

