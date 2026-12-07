2344

Tue Oct 12 2021 10:57:33 GMT+0100 (GMT+01:00)

 mysql reset auto increment to 1

ALTER TABLE
  table_name AUTO_INCREMENT = 1;
ALTER TABLE
  tablename AUTO_INCREMENT = 1
SET
  @ num: = 0;
UPDATE
  your_table
SET
  id = @ num: = (@ num + 1);
ALTER TABLE
  your_table AUTO_INCREMENT = 1;
ALTER SEQUENCE users_id_seq RESTART WITH 1;
# | | # TABLE COLUMN

