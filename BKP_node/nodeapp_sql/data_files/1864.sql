1864

Tue Oct 12 2021 10:56:44 GMT+0100 (GMT+01:00)

 ms sql truncate table vs delete

-- Quick, no possible rollback TRUNCATE TABLE my_table; -- With possible rollback DELETE FROM my_table; COMMIT;  -- or ROLLBACK;

