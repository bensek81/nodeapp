1605

Tue Oct 12 2021 10:56:19 GMT+0100 (GMT+01:00)

 incompatible sql mode=only full group by

mysql >
SET
  GLOBAL sql_mode = (
    SELECT
      REPLACE(@ @ sql_mode, 'ONLY_FULL_GROUP_BY', '')
  );

