730

Tue Oct 12 2021 10:54:48 GMT+0100 (GMT+01:00)

 create user sql server

/*You can also create a login using the T-SQL command.*/
CREATE LOGIN MyLogin WITH PASSWORD = '123';
-- Creates the login AbolrousHazem with password '340$Uuxwp7Mcxo7Khy'.   CREATE LOGIN username        WITH PASSWORD = 'password';   GO    -- Creates a database user for the login created above.   CREATE USER AbolrousHazem FOR LOGIN AbolrousHazem;   GO

