3135

Tue Oct 12 2021 10:58:54 GMT+0100 (GMT+01:00)

 postgres add prefix to primary key

CREATE TRIGGER test BEFORE INSERT ON name_of_table FOR EACH ROW
SET
  row_nanme = CONCAT('prefix-', primary_key);

