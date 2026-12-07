3443

Tue Oct 12 2021 10:59:26 GMT+0100 (GMT+01:00)

 remove default constraint sql server

ALTER TABLE
  < schema_name,
  sysname,
  dbo >.< table_name,
  sysname,
  table_name > DROP CONSTRAINT < default_constraint_name,
  sysname,
  default_constraint_name > GO

