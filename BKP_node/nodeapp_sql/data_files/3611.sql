3611

Tue Oct 12 2021 10:59:43 GMT+0100 (GMT+01:00)

 select sequence oracle

SELECT
  schema.seq_name.NEXTVAL
FROM
  dual;
INSERT INTO
  table_name (VALUE1)
VALUES
  (schema.seq_name.NEXTVAL AS VALUE1);

