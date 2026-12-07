4377

Tue Oct 12 2021 11:01:01 GMT+0100 (GMT+01:00)

 sqlite check if row exists

SELECT
  EXISTS(
    SELECT
      1
    FROM
      myTbl
    WHERE
      u_tag = "tag"
  );

