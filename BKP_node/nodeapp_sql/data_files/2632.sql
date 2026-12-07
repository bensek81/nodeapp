2632

Tue Oct 12 2021 10:58:01 GMT+0100 (GMT+01:00)

 oracle alter sequence restart start with

SELECT
  LAST_NUMBER
FROM
  ALL_SEQUENCES
WHERE
  SEQUENCE_NAME = 'seq_name';
ALTER SEQUENCE seq_name INCREMENT BY 100;
-- Value to reach desired value - 1 SELECT seq_name.nextval FROM dual;			-- Reinitialize value to desired ALTER SEQUENCE seq_name INCREMENT BY 1;		-- Back to init step

