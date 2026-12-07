4126

Tue Oct 12 2021 11:00:35 GMT+0100 (GMT+01:00)

 sql select from multiple tables with conditions

-- b.VALUE1 is null when ID not in table2 -- LEFT OUTER JOIN is equivalent to LEFT JOIN SELECT a.ID, a.NAME, b.VALUE1 FROM1 table1 a  LEFT OUTER JOIN table2 b ON a.ID = b.ID WHERE a.ID >= 1000; -- &dArr; Test it &dArr; (Fiddle source link)

