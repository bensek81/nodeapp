97

Tue Oct 12 2021 09:53:42 GMT+0000 (temps universel coordonné)

 FIND OUT THE NAME HIGHEST SALARY SQL

SELECT FIRST_NAME FROM EMPLOYEES WHERE SALARY = (SELECT MAX(SALARY) FROM EMPLOYEES);
/*  Highest salary by Department/Location   */
SELECT e.ename, e.sal, e.deptno, d.loc FROM emp e JOIN dept d ON e.deptno = d.deptno WHERE e.sal in (select max(sal) from emp group by deptno)

