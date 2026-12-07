3380

Tue Oct 12 2021 10:59:20 GMT+0100 (GMT+01:00)

 psql select unique

SELECT
  DISTINCT column1
FROM
  table_name;
Select
  Distinct On (u.username, u.email) u.username,
  u.email,
  l.browser,
  l.login_time
From
  users u
  Join logins l On l.username = u.username
Order By
  u.username,
  u.email,
  login_time Desc ^

