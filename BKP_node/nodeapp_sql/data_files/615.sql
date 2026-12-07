615

Tue Oct 12 2021 10:54:36 GMT+0100 (GMT+01:00)

 copy table postgres

create table schema2.the_table (like schema1.the_table including all);
insert into
  schema2.the_table
select
  *
from
  schema1.the_table;
CREATE TABLE new_table AS TABLE existing_table;
CREATE TABLE new_table AS
SELECT
  *
FROM
  existing_table
WHERE
  condition;

