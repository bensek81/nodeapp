3431

Tue Oct 12 2021 10:59:25 GMT+0100 (GMT+01:00)

 rank function in oracle with example

-- Employees per department, ranked in salary order SELECT EMPNO,        DEPTNO,        SAL,        rank() OVER (PARTITION BY DEPTNO ORDER BY SAL) AS MYRANK FROM EMP;

