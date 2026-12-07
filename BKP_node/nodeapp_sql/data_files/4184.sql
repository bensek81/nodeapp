4184

Tue Oct 12 2021 11:00:41 GMT+0100 (GMT+01:00)

 sql server connection string

Standard Security Server = myServerAddress;
Database = myDataBase;
User Id = myUsername;
Password = myPassword;
Trusted Connection Server = myServerAddress;
Database = myDataBase;
Trusted_Connection = True;
Connection to a SQL Server instance The server / instance name syntax used in the server option is the same for all SQL Server connection strings.Server = myServerName \ myInstanceName;
Database = myDataBase;
User Id = myUsername;
Password = myPassword;
Using a non - standard port If your SQL Server listens on a non - default port you can specify that using the servername,
xxxx syntax (
  note the comma,
  it 's not a colon). Server=myServerName,myPortNumber;Database=myDataBase;User Id=myUsername;Password=myPassword; The default SQL Server port is 1433 and there is no need to specify that in the connection string.
Server=myServerAddress;Database=myDataBase;User Id=myUsername;Password=myPassword;
providerName="System.Data.SqlClient"

