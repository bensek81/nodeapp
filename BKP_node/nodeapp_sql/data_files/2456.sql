2456

Tue Oct 12 2021 10:57:44 GMT+0100 (GMT+01:00)

 mysql sum with group by

-- Sum Columns only show up in SELECT statement  -- All other columns must be in both SELECT categories_column, SUM(units_column) AS total_units FROM schema.table GROUP BY categories_column;

