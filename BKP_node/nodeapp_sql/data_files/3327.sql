3327

Tue Oct 12 2021 10:59:15 GMT+0100 (GMT+01:00)

 postgresql transaction

BEGIN;
UPDATE
  accounts
SET
  balance = balance - 100.00
WHERE
  name = 'Alice';
SAVEPOINT my_savepoint;
UPDATE
  accounts
SET
  balance = balance + 100.00
WHERE
  name = 'Bob';
-- oops ... forget that and use Wally's account ROLLBACK TO my_savepoint; UPDATE accounts SET balance = balance + 100.00     WHERE name = 'Wally'; COMMIT;

