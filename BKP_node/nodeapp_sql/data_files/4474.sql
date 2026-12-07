4474

Tue Oct 12 2021 11:01:12 GMT+0100 (GMT+01:00)

 t-sql test if table exists

IF (
  EXISTS (
    SELECT
      *
    FROM
      INFORMATION_SCHEMA.TABLES
    WHERE
      TABLE_SCHEMA = 'TheSchema'
      AND TABLE_NAME = 'TheTable'
  )
) BEGIN --Do Stuff END

