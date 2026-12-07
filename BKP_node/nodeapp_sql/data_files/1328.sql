1328

Tue Oct 12 2021 10:55:49 GMT+0100 (GMT+01:00)

 how to drop a database in sql server when it is in use

BY LOVE SINGH USE master;
GO ALTER DATABASE OnlineRestaurant2
SET
  SINGLE_USER WITH ROLLBACK IMMEDIATE;
GO DROP DATABASE OnlineRestaurant2;

