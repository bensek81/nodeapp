879

Tue Oct 12 2021 10:55:03 GMT+0100 (GMT+01:00)

 disallowed function mysql to date()

mysql >
Select
  STR_TO_DATE('22.10.2017', GET_FORMAT(DATE, 'EUR')) AS 'EUROPEAN FORMAT';
+ -----------------+ | EUROPEAN FORMAT | +-----------------+ | 2017-10-22      | +-----------------+ 1 row in set (0.00 sec)
mysql >
SELECT
  STR_TO_DATE('18,05,2009', '%d,%m,%Y');
+ --------------------------------------+ | STR_TO_DATE('18,05,2009','%d,%m,%Y') | +--------------------------------------+ | 2009-05-18                           |  +--------------------------------------+ 1 row in set (0.00 sec)
SELECT
  STR_TO_DATE('18,05,2009', '%d,%m,%Y');
SELECT
  STR_TO_DATE('21,5,2013', '%d,%m,%Y');
mysql >
Select
  *
from
  date_testing1;
+ -------+------------+ | Name | Date        | +-------+------------+ | Ram   | 2017-05-03 | | Shyam | 2003-10-31 | +-------+------------+ 2 rows in set (0.07 sec)  mysql> Select Name, Date, DATE_FORMAT(date,GET_FORMAT(date,'USA'))AS 'DATE IN US FORMAT'from date_testing1 Where Name='Ram'; +------+------------+-------------------+ | Name | Date       | DATE IN US FORMAT | +------+------------+-------------------+ | Ram | 2017-05-03  | 05.03.2017        | +------+------------+-------------------+ 1 row in set (0.00 sec)

