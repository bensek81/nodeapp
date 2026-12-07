3419

Tue Oct 12 2021 10:59:23 GMT+0100 (GMT+01:00)

 query to find object dependencies in oracle

-- Dependencies on a view, table, ... SELECT *   FROM ALL_DEPENDENCIES			-- or DBA_DEPENDENCIES or USER_DEPENDENCIES  WHERE TYPE = 'VIEW'			-- or 'PROCEDURE', 'SYNONYM'...    AND REFERENCED_OWNER = 'OBJECT_OWNER'    AND REFERENCED_NAME = 'OBJECT_NAME';

