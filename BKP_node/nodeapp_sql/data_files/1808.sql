1808

Tue Oct 12 2021 10:56:38 GMT+0100 (GMT+01:00)

 mariadb date diff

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

