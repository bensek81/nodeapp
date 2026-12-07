3310

Tue Oct 12 2021 10:59:13 GMT+0100 (GMT+01:00)

 postgresql reset auto increment

-- if you dont mind losing the data, do the following TRUNCATE TABLE someTable RESTART IDENTITY;
-- Change the starting value of the sequence  ALTER SEQUENCE project_id_seq RESTART 3000;  -- Same but dynamic :  SELECT SETVAL('project_id_seq', (SELECT MAX(id) + 1 FROM project));
ALTER SEQUENCE product_id_seq RESTART WITH 1453

