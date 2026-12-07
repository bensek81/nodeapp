119

Tue Oct 12 2021 10:53:44 GMT+0100 (GMT+01:00)

 How to check current user in mySQL

SELECT
  User,
  Host
FROM
  mysql.user;
-- mysql current user: SELECT USER(); -- or SELECT CURRENT_USER();
SELECT
  USER();

