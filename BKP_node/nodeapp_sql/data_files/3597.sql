3597

Tue Oct 12 2021 10:59:41 GMT+0100 (GMT+01:00)

 select nextval from sequence oracle

SELECT
  LAST_NUMBER
FROM
  ALL_SEQUENCES
WHERE
  SEQUENCE_NAME = 'seq_name';
ALTER SEQUENCE seq_name INCREMENT BY 100;
-- Value to reach desired value - 1 SELECT seq_name.nextval FROM dual;			-- Reinitialize value to desired ALTER SEQUENCE seq_name INCREMENT BY 1;		-- Back to init step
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

