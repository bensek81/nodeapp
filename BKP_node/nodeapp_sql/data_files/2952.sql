2952

Tue Oct 12 2021 10:58:35 GMT+0100 (GMT+01:00)

 oracle sql drop sequence

DROP SEQUENCE sequence_name;
DECLARE s_exist NUMBER(1);
BEGIN
SELECT
  CASE
    WHEN exists(
      SELECT
        *
      FROM
        ALL_SEQUENCES
      WHERE
        SEQUENCE_NAME = 'seq_name'
    ) THEN 1
    ELSE 0
  END INTO s_exist
FROM
  DUAL;
IF s_exist = 1 THEN EXECUTE IMMEDIATE 'DROP SEQUENCE seq_name';
END IF;
END;

