3780

Tue Oct 12 2021 11:00:00 GMT+0100 (GMT+01:00)

 sql check roles

USE master GO
SELECT
  DP1.name AS DatabaseRoleName,
  isnull (DP2.name, 'No members') AS DatabaseUserName
FROM
  sys.database_role_members AS DRM
  RIGHT OUTER JOIN sys.database_principals AS DP1 ON DRM.role_principal_id = DP1.principal_id
  LEFT OUTER JOIN sys.database_principals AS DP2 ON DRM.member_principal_id = DP2.principal_id
WHERE
  DP1.type = 'R'
ORDER BY
  DP1.name;

