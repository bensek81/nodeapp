1994

Tue Oct 12 2021 10:56:58 GMT+0100 (GMT+01:00)

 mysql coalesce

# Avoid sum null
SELECT
  SUM(COALESCE(field_with_null_values, 0)) as s
FROM
  tablename # Avoid concat string null
SELECT
  CONCAT(
    name_never_null,
    ' ',
    COALESCE(surname_with_null_values, '')
  ) as complete_name
FROM
  users The COALESCE() function returns the first non - null value in a list.Example:
SELECT
  COALESCE(NULL, NULL, 'W3Schools.com', NULL, 'Example.com');
output: 'W3Schools.com'

