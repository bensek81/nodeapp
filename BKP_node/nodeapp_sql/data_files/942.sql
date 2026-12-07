942

Tue Oct 12 2021 10:55:10 GMT+0100 (GMT+01:00)

 drop table if exists oracle

DECLARE existing_table number;
BEGIN
SELECT
  count(*) into existing_table
FROM
  ALL_TABLES
WHERE
  TABLE_NAME = 'table_name'
  AND OWNER = 'owner';
IF existing_table = 1 then EXECUTE IMMEDIATE 'DROP TABLE owner.table_name';
END IF;
END;
/ CREATE TABLE owner.table_name (BDAY DATE, [...]);

