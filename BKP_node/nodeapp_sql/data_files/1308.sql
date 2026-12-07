1308

Tue Oct 12 2021 10:55:47 GMT+0100 (GMT+01:00)

 how to delete all duplicate items in mysql

DELETE FROM
  FriendsData
WHERE
  fID NOT IN (
    SELECT
      fID
    FROM
      FriendsData
    GROUP BY
      UserID,
      FriendsUserID,
      IsSpecial,
      CreatedBy
  )

