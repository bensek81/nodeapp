2449

Tue Oct 12 2021 10:57:44 GMT+0100 (GMT+01:00)

 mysql strict trans tables

SHOW VARIABLES LIKE 'sql_mode';
-- enabled if STRICT_TRANS_TABLES is present SET GLOBAL sql_mode = '';							-- disables strict mode SET GLOBAL sql_mode = 'STRICT_TRANS_TABLES';		-- enables strict mode

