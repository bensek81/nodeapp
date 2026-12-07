2069

Tue Oct 12 2021 10:57:06 GMT+0100 (GMT+01:00)

 mysql decimal remove trailing zeros

REPLACE('0349010330', '0', '');
SELECT
  TRIM(` column_name `) + 0
FROM
  ` table_name `;

