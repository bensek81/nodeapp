436

Tue Oct 12 2021 10:54:19 GMT+0100 (GMT+01:00)

 c# select Mysql

DataSet ds = new DataSet();
using (
  MySqlConnection con = new MySqlConnection(connectionstr)
) { using (MySqlCommand cmd = con.CreateCommand()) { con.Open();
cmd.CommandText = "select * from mysql.user;";
MySqlDataAdapter adapter = new MySqlDataAdapter(cmd);
adapter.Fill(ds);
} }

