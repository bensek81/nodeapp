4201

Tue Oct 12 2021 11:00:43 GMT+0100 (GMT+01:00)

 sql server drop table if exists

DROP TABLE IF EXISTS dbo.Customers DROP TABLE IF EXISTS dbo.Scores IF OBJECT_ID('dbo.Scores', 'U') IS NOT NULL DROP TABLE dbo.Scores;
IF OBJECT_ID('dbo.Scores', 'U') IS NOT NULL DROP TABLE dbo.Scores;
-- Classic table IF OBJECT_ID('my_schema.my_table', 'U') IS NOT NULL DROP TABLE my_schema.my_table;  -- Temporary table IF OBJECT_ID('tempdb.my_schema.#my_table') IS NOT NULL DROP TABLE #my_table;

