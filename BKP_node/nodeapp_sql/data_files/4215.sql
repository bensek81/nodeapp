4215

Tue Oct 12 2021 11:00:44 GMT+0100 (GMT+01:00)

 sql server insert inner join

INSERT INTO
  Orders (userid, timestamp)
SELECT
  Orders.userid,
  Orders.timestamp
FROM
  Users
  INNER JOIN Orders ON Orders.id = Users.id

