916

Tue Oct 12 2021 10:55:07 GMT+0100 (GMT+01:00)

 drop all data from tables

DELETE FROM
  my_table;
-- all rows, needs a COMMIT to validate TUNCATE TABLE my_table;			-- all rows, quicker, no possible roolback

