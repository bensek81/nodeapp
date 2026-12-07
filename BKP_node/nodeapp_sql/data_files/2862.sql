2862

Tue Oct 12 2021 10:58:26 GMT+0100 (GMT+01:00)

 oracle nextval insert

SELECT
  schema.seq_name.NEXTVAL
FROM
  dual;
INSERT INTO
  table_name (VALUE1)
VALUES
  (schema.seq_name.NEXTVAL AS VALUE1);

