2683

Tue Oct 12 2021 10:58:08 GMT+0100 (GMT+01:00)

 oracle concat datetime

SELECT
  TO_DATE(
    TO_CHAR(t.fromdate, 'dd-mm-yyyy') | | ' ' | | TO_CHAR(t.fromtime, 'hh24:mi:ss'),
    'dd-mm-yyyy hh24:mi:ss'
  ) as full_date_col
FROM
  YourTable t

