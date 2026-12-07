3798

Tue Oct 12 2021 11:00:02 GMT+0100 (GMT+01:00)

 sql connection c#

private static void CreateCommand(string queryString, string connectionString) { using (
  SqlConnection connection = new SqlConnection(connectionString)
) { SqlCommand command = new SqlCommand(queryString, connection);
command.Connection.Open();
command.ExecuteNonQuery();
} }

