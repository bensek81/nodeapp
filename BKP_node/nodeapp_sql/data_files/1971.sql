1971

Tue Oct 12 2021 10:56:55 GMT+0100 (GMT+01:00)

 mysql change database charset and collation

ALTER DATABASE databasename CHARACTER
SET
  utf8mb4 COLLATE utf8mb4_unicode_ci;
ALTER TABLE
  tablename CONVERT TO CHARACTER
SET
  utf8mb4 COLLATE utf8mb4_unicode_ci;

