3899

Tue Oct 12 2021 11:00:12 GMT+0100 (GMT+01:00)

 sql empty table

TRUNCATE TABLE table_name;
TRUNCATE TABLE table;
-- Quick, no possible rollback TRUNCATE TABLE my_table; -- With possible rollback DELETE FROM my_table; COMMIT;  -- or ROLLBACK;

