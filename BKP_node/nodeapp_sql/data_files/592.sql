592

Tue Oct 12 2021 10:54:34 GMT+0100 (GMT+01:00)

 convert rows to columns in sql server

-- convert rows to columns in sql server (PIVOT) SELECT Firstname, Amount, PostalCode FROM (          SELECT value, columnname          FROM yourtable      ) d PIVOT (     max(value)     FOR columnname IN (Firstname, Amount, PostalCode) ) piv;

