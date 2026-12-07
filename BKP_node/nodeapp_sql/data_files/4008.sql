4008

Tue Oct 12 2021 11:00:23 GMT+0100 (GMT+01:00)

 sql mode=only full group by

mysql >
SET
  GLOBAL sql_mode = (
    SELECT
      REPLACE(@ @ sql_mode, 'ONLY_FULL_GROUP_BY', '')
  );
mysql >
SET
  GLOBAL sql_mode = (
    SELECT
      REPLACE(@ @ sql_mode, 'ONLY_FULL_GROUP_BY', '')
  );

