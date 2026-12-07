3269

Tue Oct 12 2021 10:59:09 GMT+0100 (GMT+01:00)

 postgresql get last day of month

create function end_of_month(date) returns date as $ $
select
  (
    date_trunc('month', $ 1) + interval '1 month' - interval '1 day'
  ):: date;
$ $ language 'sql' immutable strict;
SELECT
  (
    date_trunc('month', '2017-01-05':: date) + interval '1 month' - interval '1 day'
  ):: date AS end_of_month;

