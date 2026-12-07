3486

Tue Oct 12 2021 10:59:30 GMT+0100 (GMT+01:00)

 reset postgres table index to next max value

SELECT
  SETVAL('some_table_id_seq', MAX(id) + 1)
FROM
  some_table

