4177

Tue Oct 12 2021 11:00:40 GMT+0100 (GMT+01:00)

 sql server check if temp table exists

IF OBJECT_ID('tempdb..#Results') IS NOT NULL DROP TABLE # Results GO IF OBJECT_ID('tempdb..#Results') IS NOT NULL DROP TABLE # Results IF OBJECT_ID('tempdb..#Results') IS NOT NULL Truncate TABLE # Results
else CREATE TABLE # Results (Company CHAR(3), StepId TINYINT, FieldId TINYINT,)

