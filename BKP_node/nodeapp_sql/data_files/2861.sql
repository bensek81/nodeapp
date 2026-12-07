2861

Tue Oct 12 2021 10:58:25 GMT+0100 (GMT+01:00)

 oracle nextval

SELECT
  schema.seq_name.NEXTVAL
FROM
  dual;
INSERT INTO
  table_name (VALUE1)
VALUES
  (schema.seq_name.NEXTVAL AS VALUE1);
select
  sec_codigolibros.nextval
from
  dual;

