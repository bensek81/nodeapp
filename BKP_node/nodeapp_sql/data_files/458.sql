458

Tue Oct 12 2021 10:54:21 GMT+0100 (GMT+01:00)

 case insensitive sql

-- find everyone with  first_name contains d case insensitive manner Make everthing either lower or upper case  SELECT FIRST_NAME , LAST_NAME  FROM EMPLOYEES  WHERE LOWER(FIRST_NAME) LIKE '%d%' ;

