2053

Tue Oct 12 2021 10:57:04 GMT+0100 (GMT+01:00)

 mysql date diff in seconds

SELECT
  DATEDIFF(expr1, expr2) as difference_in_days;
select
  DATEDIFF('2020-05-15', '2020-05-10');
/ / returns 5
select
  DATEDIFF('2020-05-13', '2020-05-16');
/ / returns -3
select
  DATEDIFF('2020-06-30', '2020-05-30');
/ / returns 30
SELECT
  TIME_TO_SEC(
    TIMEDIFF('2021-05-22 12:00:00', '2021-05-22 12:00:37')
  ) as diff_in_seconds;

