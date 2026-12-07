3906

Tue Oct 12 2021 11:00:13 GMT+0100 (GMT+01:00)

 sql exists

IF EXISTS (
  SELECT
    *
  FROM
    tblGLUserAccess
  WHERE
    GLUserName = 'xxxxxxxx'
) BEGIN
SELECT
  1
END
ELSE BEGIN
SELECT
  2
END Checks for the existence of any record within the subquery,
returning true if one
or more records are returned.Example: Lists any dealerships with a deal finance percentage less than 10.SELECT dealership_name
FROM
  dealerships
WHERE
  EXISTS (
    SELECT
      deal_name
    FROM
      deals
    WHERE
      dealership_id = deals.dealership_id
      AND finance_ percentage < 10
  );

