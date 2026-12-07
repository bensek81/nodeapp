3254

Tue Oct 12 2021 10:59:07 GMT+0100 (GMT+01:00)

 postgresql distinct

SELECT
  DISTINCT bcolor
FROM
  distinct_demo
ORDER BY
  bcolor;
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

