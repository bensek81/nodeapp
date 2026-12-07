2873

Tue Oct 12 2021 10:58:27 GMT+0100 (GMT+01:00)

 oracle owner view

SELECT
  *
FROM
  USER_VIEWS;
-- Views from connected schema SELECT * FROM ALL_VIEWS;		-- Views available to connected schema 	SELECT * FROM ALL_VIEWS WHERE OWNER = 'SCHEMA_NAME'; 	SELECT * FROM ALL_VIEWS WHERE VIEW_NAME = 'VIEW_NAME'; SELECT * FROM DBA_VIEWS;		-- All database Views

