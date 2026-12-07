3286

Tue Oct 12 2021 10:59:10 GMT+0100 (GMT+01:00)

 postgresql left join distinct on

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

