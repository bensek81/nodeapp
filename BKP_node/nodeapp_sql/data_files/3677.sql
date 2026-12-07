3677

Tue Oct 12 2021 10:59:49 GMT+0100 (GMT+01:00)

 show primary key in sql

-- NOTE: this is for SQL-Oracle specifically  -- syntax: SELECT cols.table_name, cols.column_name, cols.position, cons.status, cons.owner FROM all_constraints cons, all_cons_columns cols WHERE cols.table_name = '<table-name>' -- Replace <table-name> with your table-name AND cons.constraint_type = 'P' AND cons.constraint_name = cols.constraint_name AND cons.owner = cols.owner   -- example: SELECT cols.table_name, cols.column_name, cols.position, cons.status, cons.owner FROM all_constraints cons, all_cons_columns cols WHERE cols.table_name = 'CUSTOMERS'  AND cons.constraint_type = 'P' AND cons.constraint_name = cols.constraint_name AND cons.owner = cols.owner
The PRIMARY KEY constraint uniquely identifies each record in a table.Primary keys must contain UNIQUE
values
,
  and cannot contain NULL
values
.A table can have only ONE primary key;
and in the table,
this primary key can consist of single
or multiple columns (fields).

