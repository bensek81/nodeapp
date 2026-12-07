4193

Tue Oct 12 2021 11:00:42 GMT+0100 (GMT+01:00)

 sql server date format yyyy-MM-ddThh:mm:ss

select
  REPLACE(convert(varchar, getdate(), 20), ' ', 'T') convert(varchar, [ column_date ], 20) --(date or datetime) to yyyy-MM-dd HH:mm:ss convert(varchar, [column_date], 23) --(date or datetime) to yyyy-MM-dd  --ref https://www.mssqltips.com/sqlservertip/1145/date-and-time-conversions-using-sql-server/

