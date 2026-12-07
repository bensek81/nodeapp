1760

Tue Oct 12 2021 10:56:34 GMT+0100 (GMT+01:00)

 list all permissions on a table in postgres

SELECT
  grantee,
  privilege_type
FROM
  information_schema.role_table_grants
WHERE
  table_name = 'mytable'

