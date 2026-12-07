4240

Tue Oct 12 2021 11:00:46 GMT+0100 (GMT+01:00)

 sql server remove enter from string

SELECT
  REPLACE(REPLACE(@ str, CHAR(13), ''), CHAR(10), '')

