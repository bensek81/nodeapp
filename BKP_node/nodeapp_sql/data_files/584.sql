584

Tue Oct 12 2021 10:54:33 GMT+0100 (GMT+01:00)

 convert date to dd/mm/yyyy sql

SELECT
  CONVERT(varchar(10), CONVERT(date, '13/12/2016', 103), 120) Cast('2011-07-07' as date) as convertedDate
select
  CONVERT(char(10), GetDate(), 103)
  /* 30/06/2021 */
select
  CONVERT(char(10), GetDate(), 126)
  /* 2020-12-23 */

