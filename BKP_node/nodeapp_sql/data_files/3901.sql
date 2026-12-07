3901

Tue Oct 12 2021 11:00:13 GMT+0100 (GMT+01:00)

 sql ends with string

-- Case insensitive SELECT * FROM my_table WHERE upper(my_column) LIKE 'SEARCHED %';  -- starts with SELECT * FROM my_table WHERE upper(my_column) LIKE '% SEARCHED';  -- ends with SELECT * FROM my_table WHERE upper(my_column) LIKE '%SEARCHED%';  -- contains

