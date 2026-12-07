2473

Tue Oct 12 2021 10:57:46 GMT+0100 (GMT+01:00)

 mysql to lowercase

+ --------------------+ | LOWER('ATTENTION') | +--------------------+ | attention          | +--------------------+
UPDATE
  my_table
SET
  my_column = LOWER(my_column)

