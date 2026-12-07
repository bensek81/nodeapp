1541

Tue Oct 12 2021 10:56:12 GMT+0100 (GMT+01:00)

 how to use lower case in mysql

+ --------------------+ | LOWER('ATTENTION') | +--------------------+ | attention          | +--------------------+
UPDATE
  my_table
SET
  my_column = LOWER(my_column)

