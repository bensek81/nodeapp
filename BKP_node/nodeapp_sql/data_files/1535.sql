1535

Tue Oct 12 2021 10:56:12 GMT+0100 (GMT+01:00)

 how to update values in sql

--update query example  UPDATE table_name  SET column1 = value1, column2 = value2, ...  WHERE condition;
UPDATE
  TABLE
SET
  EndDate = CAST('2009-05-25' AS DATETIME)
WHERE
  Id = 1
UPDATE
  YourTable
SET
  Col1 = OtherTable.Col1,
  Col2 = OtherTable.Col2
FROM
  (
    SELECT
      ID,
      Col1,
      Col2
    FROM
      other_table
  ) AS OtherTable
WHERE
  OtherTable.ID = YourTable.ID / / to
update
  value
UPDATE
  students
SET
  course_id = 102
WHERE
  last_name = 'Jones';
- > if there is no condition it will
update
  all ! Updates existing data in a table.Example: Updates the mileage
  and serviceDue
values
  for a vehicle with an id of 45 in the cars table.UPDATE cars
SET
  mileage = 23500,
  serviceDue = 0
WHERE
  id = 45;

