241

Tue Oct 12 2021 10:53:57 GMT+0100 (GMT+01:00)

 Sql query to force the database to be drop

BY LOVE SINGH USE master;
GO ALTER DATABASE OnlineRestaurant2
SET
  SINGLE_USER WITH ROLLBACK IMMEDIATE;
GO DROP DATABASE OnlineRestaurant2;

