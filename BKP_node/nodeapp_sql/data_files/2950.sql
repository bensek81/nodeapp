2950

Tue Oct 12 2021 10:58:35 GMT+0100 (GMT+01:00)

 oracle sql drop column if exists

DECLARE l_cnt NUMBER;
BEGIN
SELECT
  COUNT(*) INTO l_cnt
FROM
  dba_tab_columns
WHERE
  owner = 'my_owner'
  AND table_name = 'my_table'
  AND column_name = 'my_column';
IF(l_cnt = 1) THEN EXECUTE IMMEDIATE 'ALTER TABLE my_table DROP COLUMN my_column';
END IF;
END;

