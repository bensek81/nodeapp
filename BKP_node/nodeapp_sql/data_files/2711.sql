2711

Tue Oct 12 2021 10:58:10 GMT+0100 (GMT+01:00)

 oracle create synonym

-- Can be a table, package, procedure... CREATE OR REPLACE SYNONYM syn_name FOR my_schema.my_table;       CREATE OR REPLACE PUBLIC SYNONYM syn_name FOR my_schema.my_table;  -- Through a dblink: CREATE OR REPLACE SYNONYM syn_name FOR my_schema.my_table@my_dblink;
CREATE
OR REPLACE PUBLIC SYNONYM suppliers FOR app.suppliers;

