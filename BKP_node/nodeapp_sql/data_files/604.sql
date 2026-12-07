604

Tue Oct 12 2021 10:54:35 GMT+0100 (GMT+01:00)

 copy data from one database to another

INSERT INTO
  dbo.YourTableNameHere
SELECT
  *
FROM
  [ SourceServer ].[ SourceDatabase ].dbo.YourTableNameHere Copy CodeSelect * into DestinationDB.dbo.tableName
from
  SourceDB.dbo.SourceTable Let & rsquo;
s assume that,
we have our employee table.We have to copy this data into another table.For this purpose,
we can use the
INSERT INTO
SELECT
  operator.Before we go ahead
  and do that,
  we would have to create another table that would have the same structure as the given table.& bull;
First create the second table with the same table structure with copied one.& bull;
Then use the syntax: Let & rsquo;
s say employee_duplicate is New table employee is First table that we want to copy it into new table
INSERT INTO
  employee_duplicate
SELECT
  *
FROM
  employee;

