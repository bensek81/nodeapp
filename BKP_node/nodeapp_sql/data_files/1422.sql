1422

Tue Oct 12 2021 10:55:59 GMT+0100 (GMT+01:00)

 how to know the character set of an oracle databes

SELECT
  *
FROM
  nls_database_parameters
WHERE
  PARAMETER = 'NLS_CHARACTERSET';
SELECT
  *
FROM
  v $ nls_parameters
WHERE
  PARAMETER = 'NLS_CHARACTERSET';
-- NLS_CHARACTERSET for VARCHAR2, NLS_NCHAR_CHARACTERSET for NVARCHAR2 SELECT * FROM database_properties WHERE PROPERTY_NAME     IN ('NLS_CHARACTERSET', 'NLS_NCHAR_CHARACTERSET');
select
  *
from
  database_properties
where
  PROPERTY_NAME in ('NLS_CHARACTERSET', 'NLS_NCHAR_CHARACTERSET')

