4213

Tue Oct 12 2021 11:00:44 GMT+0100 (GMT+01:00)

 sql server get week dates from week number

datepart(wk, DateToParse)
SELECT
  TO_CHAR(your_table.date_colunm, 'DAY')
FROM
  your_table;
SELECT
  DATEADD(
    DAY,
    2 - DATEPART(WEEKDAY, GETDATE()),
    CAST(GETDATE() AS DATE)
  ) [ Week_Start_Date ],
  DATEADD(
    DAY,
    8 - DATEPART(WEEKDAY, GETDATE()),
    CAST(GETDATE() AS DATE)
  ) [ Week_End_Date ]

