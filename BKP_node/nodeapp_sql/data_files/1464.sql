1464

Tue Oct 12 2021 10:56:03 GMT+0100 (GMT+01:00)

 how to retrieve data from multiple tables in sql

-- b.VALUE1 is null when ID not in table2 -- LEFT OUTER JOIN is equivalent to LEFT JOIN SELECT a.ID, a.NAME, b.VALUE1 FROM1 table1 a  LEFT OUTER JOIN table2 b ON a.ID = b.ID WHERE a.ID >= 1000; -- &dArr; Test it &dArr; (Fiddle source link)

