4569

Tue Oct 12 2021 11:01:21 GMT+0100 (GMT+01:00)

 unique element in sql

SELECT
  DISTINCT column1,
  column1,
.....FROM TABLE
  /*DISTINCT WILL NOT SELECT THE SAME VALUES IN SAME COLUMN*/
  Distinct: helps to displays the non duplicate records
  when retrieving the records
from
  a table.SELECT DISTINCT FIRST_NAME
FROM
  VISITORS;
DISTINCT -
select
  distinct *
from
  employees;
= = > retrieves any row if it has at least a single unique column.-
select
  distinct first_name
from
  employees;
= = > retrieves unique names
from
  table.(removes duplicates) -
select
  distinct count(*)
from
  employees;
retrieve number of unique rows if any row has at least a single unique data.

