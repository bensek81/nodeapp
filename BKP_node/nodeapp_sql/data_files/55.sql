55

Tue Oct 12 2021 10:53:38 GMT+0100 (GMT+01:00)

 Converting mysql tables to charset utf8mb4

--For each database:  ALTER DATABASE     database_name     CHARACTER SET = utf8mb4     COLLATE = utf8mb4_unicode_ci;      --For each table:  ALTER TABLE     table_name     CONVERT TO CHARACTER SET utf8mb4     COLLATE utf8mb4_unicode_ci;      --For each column:  ALTER TABLE     table_name     CHANGE column_name column_name     VARCHAR(191)     CHARACTER SET utf8mb4     COLLATE utf8mb4_unicode_ci;
ALTER TABLE
  table_name CONVERT TO CHARACTER
SET
  utf8mb4 COLLATE utf8mb4_unicode_ci;
ALTER TABLE
  table_name CHANGE column_name column_name VARCHAR(191) CHARACTER
SET
  utf8mb4 COLLATE utf8mb4_unicode_ci;
ALTER DATABASE database_name CHARACTER
SET
  = utf8mb4 COLLATE = utf8mb4_unicode_ci;

