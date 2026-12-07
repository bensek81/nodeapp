1495

Tue Oct 12 2021 10:56:07 GMT+0100 (GMT+01:00)

 how to select unique element in sql

SELECT
  DISTINCT column1,
  column2,
...FROM table_name;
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
retrieve number of unique rows if any row has at least a single unique data.DISTINCT -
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
retrieve number of unique rows if any row has at least a single unique data.This constraint ensures all
values
  in a column are unique.Example 1 (MySQL): Adds a unique constraint to the id column
  when creating a new users table.CREATE TABLE users (id int NOT NULL, name varchar(255) NOT NULL, UNIQUE (id));
Example 2 (MySQL): Alters an existing column to
add
  a UNIQUE constraint.ALTER TABLE users
ADD
  UNIQUE (id);

