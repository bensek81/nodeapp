3945

Tue Oct 12 2021 11:00:17 GMT+0100 (GMT+01:00)

 sql how to replace full stop

SELECT
  REPLACE(
    REPLACE(REPLACE(` column_name `, ',', ''), '.', ''),
    '-',
    ''
  )
FROM
  ` table_name `

