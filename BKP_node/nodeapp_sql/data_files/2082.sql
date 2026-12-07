2082

Tue Oct 12 2021 10:57:08 GMT+0100 (GMT+01:00)

 mysql delete if not in another table

DELETE b
FROM
  BLOB b
  LEFT JOIN FILES f ON f.id = b.fileid
WHERE
  f.id IS NULL
DELETE FROM
  BLOB
WHERE
  NOT EXISTS(
    SELECT
      NULL
    FROM
      FILES f
    WHERE
      f.id = fileid
  )
DELETE FROM
  BLOB
WHERE
  fileid NOT IN (
    SELECT
      f.id
    FROM
      FILES f
  )

