395

Tue Oct 12 2021 10:54:14 GMT+0100 (GMT+01:00)

 asp.net core sql server stored procedure

var emailAddressParam = new SqlParameter("@emailAddress", id.EmailAddress);
var passwordParam = new SqlParameter("@passwordHash", id.PasswordHash);
var users = context.UserProfiles.FromSqlRaw(
  "exec sp_GetUsers @emailAddress, @passwordHash",
  emailAddressParam,
  passwordParam
).ToList();

