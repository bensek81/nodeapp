4467

Tue Oct 12 2021 11:01:11 GMT+0100 (GMT+01:00)

 t-sql disable system versioning

-- REF: https://docs.microsoft.com/en-us/sql/relational-databases/tables/stopping-system-versioning-on-a-system-versioned-temporal-table?view=sql-server-ver15 ALTER TABLE [TABLE_NAME]  SET(SYSTEM_VERSIONING = OFF) GO

