108

Tue Oct 12 2021 10:53:43 GMT+0100 (GMT+01:00)

 GROUP BY clause; this is incompatible with sql mode=only full group by

SET
  GLOBAL sql_mode = (
    SELECT
      REPLACE(@ @ sql_mode, 'ONLY_FULL_GROUP_BY', '')
  );
SET
  SESSION sql_mode = (
    SELECT
      REPLACE(@ @ sql_mode, 'ONLY_FULL_GROUP_BY', '')
  );
mysql >
SET
  GLOBAL sql_mode = (
    SELECT
      REPLACE(@ @ sql_mode, 'ONLY_FULL_GROUP_BY', '')
  );
mysql >
set
  global sql_mode = 'STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION';
mysql >
set
  session sql_mode = 'STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION';
check this article for solved this issue https: / / afrijaldzuhri.com / mengatasi - error - group - by - di - mysql /

