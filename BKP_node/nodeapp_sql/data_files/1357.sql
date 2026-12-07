1357

Tue Oct 12 2021 10:55:51 GMT+0100 (GMT+01:00)

 how to find unique element in sql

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

