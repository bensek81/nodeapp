3028

Tue Oct 12 2021 10:58:43 GMT+0100 (GMT+01:00)

 oracle user quota on tablespace

SELECT
  *
FROM
  DBA_TS_QUOTAS
WHERE
  USERNAME = 'MY_USER';
ALTER USER my_user QUOTA 500M ON my_tablespace;
ALTER USER my_user QUOTA UNLIMITED ON my_tablespace;

