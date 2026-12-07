4371

Tue Oct 12 2021 11:01:01 GMT+0100 (GMT+01:00)

 sqlite3.OperationalError: near "7": syntax error

cur.execute(
  'INSERT INTO "{}" VALUES(?, ?)'.format(group.replace('"', '""')),
  (food, 1)
) cur.execute(
  'SELECT COUNT(Name) FROM "{}" WHERE Name=?'.format(group.replace('"', '""')),
  (food,)
) cur.execute(
  'UPDATE "{}" SET Times=? WHERE Name=?'.format(group.replace('"', '""')),
  (times_before + 1, food)
)

