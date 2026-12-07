1058

Tue Oct 12 2021 10:55:22 GMT+0100 (GMT+01:00)

 full sql mode

mysql >
SET
  GLOBAL sql_mode = (
    SELECT
      REPLACE(@ @ sql_mode, 'ONLY_FULL_GROUP_BY', '')
  );

