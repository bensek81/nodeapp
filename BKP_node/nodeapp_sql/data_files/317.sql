317

Tue Oct 12 2021 10:54:06 GMT+0100 (GMT+01:00)

 aggregate function in sql

-- Emp_Id is a Column Name  -- employee_tble is Table Name;   select count(Emp_Id) from employee_tbl;  select min(Salary) from employee_tbl;  select max(Salary) from employee_tbl;  select sum(Salary) from employee_tbl;  select avg(Salary) from employee_tbl;
The following are the most commonly used SQL aggregate functions: AVG & ndash;
calculates the average of a
set
  of
values
.COUNT & ndash;
counts rows in a specified table
or view.MIN & ndash;
gets the minimum value in a
set
  of
values
.MAX & ndash;
gets the maximum value in a
set
  of
values
.SUM & ndash;
calculates the sum of
values
.The following illustrates the syntax of an aggregate function: aggregate_function_name(DISTINCT | ALL expression) In this syntax;
First,
specify the name of an aggregate function that you want to use such as AVG,
SUM,
and MAX.Second,
use DISTINCT if you want only distinct
values
  are considered in the calculation
  or ALL if all
values
  are considered in the calculation.By default,
  ALL is used if you don & rsquo;
t specify any modifier.Third,
the expression can be a column of a table
or an expression that consists of multiple columns with arithmetic operators.MAX & ndash;
To find the number of the maximum
values
  in the SQL table.MIN & ndash;
Number of the minimum
values
  in the table.COUNT & ndash;
Get the number of count
values
  in the SQL table.AVG & ndash;
Find average
values
  in the SQL table.SUM & ndash;
Return the summation of all non - null
values
  in the SQL table.--- GROUP FUNCTION | MULTI ROW FUNCTION | AGGREGATE FUNCTION  --- COUNT , MAX , MIN , SUM , AVG
  --- GROUP FUNCTION | MULTI ROW FUNCTION | AGGREGATE FUNCTION  --- COUNT , MAX , MIN , SUM , AVG
  & bull;
Single Row Functions: (Lower, Upper, Substr, Length) function that will run for each row
and return value for each row.Multiple Row Functions (Group functions, Aggregate functions): (Count, MIN, MAX, AVG, SUM) will run for multiple rows
and return a single value

