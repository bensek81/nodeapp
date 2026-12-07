1490

Tue Oct 12 2021 10:56:06 GMT+0100 (GMT+01:00)

 how to select multiple columns from different tables in mysql

-- MySQL  -- t1 = table1 -- dt2 = column of table SELECT t1.dt2, t2.dt4, t2.dt5, t2.dt3 #get dt3 data from table2 FROM table1 t1, table2 t2 -- Doesn't need to have t1, or t2 WHERE t1.dt2 = 'asd' AND t2.dt4 = 'qax' AND t2.dt5 = 456

