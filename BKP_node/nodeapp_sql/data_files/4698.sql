4698

Tue Oct 12 2021 11:01:34 GMT+0100 (GMT+01:00)

 what is truncate in sql

TRUNCATE TABLE table_name;
TRUNCATE TABLE table;
DELETE - - DML COMMAND - Delete Rows
from
  the table one by one - We can use
where
  clause with Delete to delete single row - Delete is slower than truncate - ROLLBACK is possible with DELETE DROP - - DDL COMMAND - Delete the entire structure
  or schema - We can 't use where clause with drop -Drop is slower than DELETE & TRUNCATE -ROLLBACK IS NOT POSSIBLE WITH DROP  TRUNCATE- -DDL COMMAND -Truncate deletes rows at a one goal -We can' t use
where
  clause with Truncate - Truncate faster than both DELETE & DROP - Rollback is not possible with Truncate -- Truncate number with cast UPDATE my_table SET my_column = CAST(my_column AS INT) WHERE ...; -- or convert UPDATE my_table SET my_column = CONVERT(INT, my_column) WHERE ...;

