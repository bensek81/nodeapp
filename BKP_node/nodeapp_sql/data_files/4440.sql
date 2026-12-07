4440

Tue Oct 12 2021 11:01:08 GMT+0100 (GMT+01:00)

 strict mode in mysql

SHOW VARIABLES LIKE 'sql_mode';
-- enabled if STRICT_TRANS_TABLES is present SET GLOBAL sql_mode='';							-- disables strict mode SET GLOBAL sql_mode='STRICT_TRANS_TABLES';		-- enables strict mode

