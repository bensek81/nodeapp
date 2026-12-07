547

Tue Oct 12 2021 10:54:29 GMT+0100 (GMT+01:00)

 commit in sql

& bull;
COMMIT & mdash;
> making all pending changes permanent;
& bull;
SAVEPOINT name & mdash;
> marks a save point & bull;
ROLLBACK & mdash;
> discharges all pending changes to prev commit & bull;
ROLLBACK TO name & mdash;
> rolls back changes to savepoint COMMIT & mdash;
> making all pending changes permanent;
& bull;
SAVEPOINT name & mdash;
> marks a save point & bull;
ROLLBACK & mdash;
> discharges all pending changes to prev commit & bull;
ROLLBACK TO name & mdash;
> rolls back changes to savepoint DELETE clause is
from
  DML,
  we can use ROLLBACK to recover the data.& bull;
ROLLBACK & mdash;
> discharges all pending changes to prev commit & bull;
ROLLBACK TO name & mdash;
> rolls back changes to savepoint

