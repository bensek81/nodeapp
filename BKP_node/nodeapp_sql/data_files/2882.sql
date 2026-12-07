2882

Tue Oct 12 2021 10:58:28 GMT+0100 (GMT+01:00)

 oracle rank() over (partition)

-- Employees per department, ranked in salary order SELECT EMPNO,        DEPTNO,        SAL,        rank() OVER (PARTITION BY DEPTNO ORDER BY SAL) AS MYRANK FROM EMP;

