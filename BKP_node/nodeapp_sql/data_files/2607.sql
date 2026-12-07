2607

Tue Oct 12 2021 10:57:59 GMT+0100 (GMT+01:00)

 oracle: using statement

SELECT
  table1.column,
  table2.column
FROM
  table1
  JOIN table2 USING (
    join_column1,
    join_column2 & hellip;
);
SQL >
SELECT
  location_id,
  street_address,
  postal_code,
  country_name 2
FROM
  locations 3
  JOIN countries 4 USING (country_id);

