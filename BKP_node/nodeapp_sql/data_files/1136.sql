1136

Tue Oct 12 2021 10:55:30 GMT+0100 (GMT+01:00)

 get week day from date in sql

SELECT
  TO_CHAR(your_table.date_colunm, 'DAY')
FROM
  your_table;
SELECT
  WEEKDAY(date);

