2975

Tue Oct 12 2021 10:58:38 GMT+0100 (GMT+01:00)

 oracle sql transaction

START TRANSACTION;
SELECT
  @ A: = SUM(salary)
FROM
  table1
WHERE
  type = 1;
UPDATE
  table2
SET
  summary = @ A
WHERE
  type = 1;
COMMIT;
START TRANSACTION [ transaction_characteristic [,
transaction_characteristic ]...] transaction_characteristic: { WITH CONSISTENT SNAPSHOT | READ WRITE | READ ONLY } BEGIN [ WORK ] COMMIT [ WORK ] [
AND [ NO ] CHAIN ] [ [ NO ] RELEASE ] ROLLBACK [ WORK ] [
AND [ NO ] CHAIN ] [ [ NO ] RELEASE ]
SET
  autocommit = { 0 | 1 }

