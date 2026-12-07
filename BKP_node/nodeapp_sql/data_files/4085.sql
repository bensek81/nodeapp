4085

Tue Oct 12 2021 11:00:31 GMT+0100 (GMT+01:00)

 sql remove decimal places

-- use cast UPDATE my_table SET my_column = CAST(my_column AS INT) WHERE ...; -- or convert UPDATE my_table SET my_column = CONVERT(INT, my_column) WHERE ...;

