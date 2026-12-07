2455

Tue Oct 12 2021 10:57:44 GMT+0100 (GMT+01:00)

 mysql sum group by

-- SELECT SUM(<column_name>) FROM <table_name> WHERE <condition>; SELECT SUM(amount) FROM invoices; SELECT client_name, SUM(amount) FROM invoices GROUP BY client_name;
-- Sum Columns only show up in SELECT statement  -- All other columns must be in both SELECT categories_column, SUM(units_column) AS total_units FROM schema.table GROUP BY categories_column;

