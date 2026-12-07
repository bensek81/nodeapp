4703

Tue Oct 12 2021 11:01:35 GMT+0100 (GMT+01:00)

 where date = max(date) in sql

SELECT
  report_id,
  computer_id,
  date_entered
FROM
  reports AS a
WHERE
  date_entered = (
    SELECT
      MAX(date_entered)
    FROM
      reports
  );

