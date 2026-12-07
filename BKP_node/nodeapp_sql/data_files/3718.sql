3718

Tue Oct 12 2021 10:59:53 GMT+0100 (GMT+01:00)

 sql COLLATE

-- set language USE master; GO ALTER DATABASE [M9_SAS_5.1.6_liquid] COLLATE French_CI_AS ; GO   -- Verify the collation setting. SELECT name, collation_name FROM sys.databases WHERE name = N'DB_name'; GO  -- you can also need to change your user's property ALTER LOGIN <SEU_LOGIN> WITH DEFAULT_LANGUAGE = Fran&ccedil;ais

