2134

Tue Oct 12 2021 10:57:13 GMT+0100 (GMT+01:00)

 mysql find db contarint

select
  *
from
  information_schema.key_column_usage
where
  constraint_name = '[CONSTRAINT_NAME]'
select
  COLUMN_NAME,
  CONSTRAINT_NAME,
  REFERENCED_COLUMN_NAME,
  REFERENCED_TABLE_NAME
from
  information_schema.KEY_COLUMN_USAGE
where
  TABLE_NAME = 'users';

