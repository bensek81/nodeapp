2129

Tue Oct 12 2021 10:57:13 GMT+0100 (GMT+01:00)

 mysql f# examples

let connectionStr = "Data Source=localhost; Port=3306; User ID=root; Password=q1w2e3;" let connection: IDbConnection = upcast new MySql.Data.MySqlClient.MySqlConnection(connectionStr)

