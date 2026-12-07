2156

Tue Oct 12 2021 10:57:15 GMT+0100 (GMT+01:00)

 mysql get character set

SELECT
  default_character_set_name
FROM
  information_schema.SCHEMATA
WHERE
  schema_name = "schemaname";

