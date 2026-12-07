2988

Tue Oct 12 2021 10:58:39 GMT+0100 (GMT+01:00)

 oracle synonym procedure

-- Can be a table, package, procedure... CREATE OR REPLACE SYNONYM syn_name FOR my_schema.my_procedure;       CREATE OR REPLACE PUBLIC SYNONYM syn_name FOR my_schema.my_procedure;  -- Through a dblink: CREATE OR REPLACE SYNONYM syn_name FOR my_schema.my_procedure@my_dblink;

