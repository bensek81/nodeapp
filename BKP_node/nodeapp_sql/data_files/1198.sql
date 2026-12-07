1198

Tue Oct 12 2021 10:55:36 GMT+0100 (GMT+01:00)

 how to add CHECK constraint to a column in postgres

alter table
  foo
add
  constraint check_positive check (some_code in ('A', 'B'));
ALTER TABLE
  foo
ADD
  CHECK (column_1 > 2);

