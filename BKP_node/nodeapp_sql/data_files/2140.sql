2140

Tue Oct 12 2021 10:57:14 GMT+0100 (GMT+01:00)

 mysql find non alphanumeric characters

/*find rows in mysql with non-alphanumeric chars*/
SELECT
  *
FROM
  user
WHERE
  first_name REGEXP "[^A-Za-z0-9]+";
/*find rows with non-alphanumeric or space chars*/
SELECT
  *
FROM
  user
WHERE
  first_name REGEXP "[^A-Za-z0-9[:space:]]+";

