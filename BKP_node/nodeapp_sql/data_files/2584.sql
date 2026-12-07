2584

Tue Oct 12 2021 10:57:57 GMT+0100 (GMT+01:00)

 null column to 0  in mysql

UPDATE
  [ table ]
SET
  [ column ] = 0
WHERE
  [ column ] IS NULL;
COALESCE(null_column, 0)

