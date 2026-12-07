1987

Tue Oct 12 2021 10:56:57 GMT+0100 (GMT+01:00)

 mysql check if password is correct c#

private bool IsValidUser(string userName, string passWord)  { bool loginSuccessful = false;  string sql = "SELECT* FROM  Login WHERE Username=@UserName AND [Password]=@Password'";  SqlCommand sqlCommand= new SqlCommand(sql, con); sqlCommand.Parameters.Add(new SqlParameter("Name", userName)); sqlCommand.Parameters.Add(new SqlParameter("[Password]", passWord)); SqlDataReader rdr = mySQL.ExecuteReader();  if (rdr.HasrRows())     loginSuccessful = true;  return loginSuccessful ; }

