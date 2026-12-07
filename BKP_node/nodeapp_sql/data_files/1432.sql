1432

Tue Oct 12 2021 10:56:00 GMT+0100 (GMT+01:00)

 how to make case insensitive in sql

-- find everyone with  first_name contains d case insensitive manner Make everthing either lower or upper case  SELECT FIRST_NAME , LAST_NAME  FROM EMPLOYEES  WHERE LOWER(FIRST_NAME) LIKE '%d%' ;

