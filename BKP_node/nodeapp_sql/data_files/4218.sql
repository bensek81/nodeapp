4218

Tue Oct 12 2021 11:00:44 GMT+0100 (GMT+01:00)

 sql server insert into temp table

--This will create a temp table on the fly SELECT last_name, first_name, hire_date, job_title  INTO #tmp_employees FROM dbo.employee WHERE hire_date > '1/1/2010'

