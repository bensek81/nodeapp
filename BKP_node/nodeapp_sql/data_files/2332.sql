2332

Tue Oct 12 2021 10:57:32 GMT+0100 (GMT+01:00)

 mysql remove last empty newline

update
  mytable
SET
  title = TRIM(
    TRAILING '\n'
    FROM
      title
  )

