925

Tue Oct 12 2021 10:55:08 GMT+0100 (GMT+01:00)

 drop database

DROP DATABASE databasename;
BY LOVE SINGH USE master;
GO ALTER DATABASE OnlineRestaurant2
SET
  SINGLE_USER WITH ROLLBACK IMMEDIATE;
GO DROP DATABASE OnlineRestaurant2;
DROP DATABASE ma_base The DROP DATABASE statement drops all tables in the database
and deletes the database permanently.Therefore,
you should be very careful
when using this statement.The following shows the syntax of the DROP DATABASE statement: DROP DATABASE [ IF EXISTS ] database_name;
In MySQL,
the schema is the synonym for the database,
therefore,
you can use them interchangeably: DROP SCHEMA [ IF EXISTS ] database_name;
DROP DATABASE databasename TO DELETE DATABASE Deletes the entire database.Example: Deletes a database named & lsquo;
websitesetup & rsquo;
.DROP DATABASE websitesetup;

