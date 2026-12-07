4269

Tue Oct 12 2021 11:00:49 GMT+0100 (GMT+01:00)

 sql server update c# example code

string name = "test1";
int id = 1;
using (
  SqlConnection cnn = new SqlConnection(
    "Server=localhost;Database=DEV;User Id=test;Password=test!@#$;Connect Timeout=5400"
  )
) { cnn.Open();
string querystr = "UPDATE [dbo].[TABLE] SET [name]=@p_name WHERE [id]=@p_id";
using (var cmd = new SqlCommand(querystr, cnn)) { / /
set
  value cmd.Parameters.AddWithValue("@p_name", name);
/ /
where
  with id cmd.Parameters.AddWithValue("@p_id", id);
int ret = cmd.ExecuteNonQuery();
} }

