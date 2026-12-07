1803

Tue Oct 12 2021 10:56:38 GMT+0100 (GMT+01:00)

 mariadb cast null to 0

SELECT
  COALESCE(col, 0)
FROM
  ` table `;

