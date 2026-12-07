235

Tue Oct 12 2021 10:53:56 GMT+0100 (GMT+01:00)

 SQLite order random

SELECT
  FIELD_NAME
FROM
  TABLE_NAME
ORDER BY
  random()
LIMIT
  1
  /* NOTE if this doesnt work try RAND() */

