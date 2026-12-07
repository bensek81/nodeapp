4354

Tue Oct 12 2021 11:00:58 GMT+0100 (GMT+01:00)

 sql where max date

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

