1234

Tue Oct 12 2021 10:55:40 GMT+0100 (GMT+01:00)

 how to check connection with sql server in c#

/// <summary> /// Test that the server is connected /// </summary> /// <param name="connectionString">The connection string</param> /// <returns>true if the connection is opened</returns> private static bool IsServerConnected(string connectionString) {     using (SqlConnection connection = new SqlConnection(connectionString))     {         try         {             connection.Open();             return true;         }         catch (SqlException)         {             return false;         }     } }

