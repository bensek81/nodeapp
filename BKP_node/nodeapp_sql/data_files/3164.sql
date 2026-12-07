3164

Tue Oct 12 2021 10:58:56 GMT+0100 (GMT+01:00)

 postgres extract date from timestamp

SELECT
  DATE(column_name)
FROM
  table_name;
SELECT
  DATE(column_name)
FROM
  table_name;
SELECT
  DATE(
    SUBSTRING(
      '2018-07-25 10:30:30'
      FROM
        1 FOR 10
    )
  );
SELECT
  '2018-07-25 10:30:30':: TIMESTAMP:: DATE;

