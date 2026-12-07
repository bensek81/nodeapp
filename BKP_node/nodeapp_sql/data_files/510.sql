510

Tue Oct 12 2021 10:54:26 GMT+0100 (GMT+01:00)

 check if sql temp table exists

IF OBJECT_ID('tempdb..#Results') IS NOT NULL DROP TABLE # Results IF OBJECT_ID('tempdb..#Results') IS NOT NULL Truncate TABLE # Results
else CREATE TABLE # Results (Company CHAR(3), StepId TINYINT, FieldId TINYINT,)

