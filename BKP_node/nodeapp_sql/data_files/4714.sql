4714

Tue Oct 12 2021 11:01:36 GMT+0100 (GMT+01:00)

 while loop sql

/* while loop SQL Server */
DECLARE @ Counter INT
SET
  @ Counter = 1 WHILE (@ Counter <= 10) BEGIN PRINT 'The counter value is = ' + CONVERT(VARCHAR, @ Counter)
SET
  @ Counter = @ Counter + 1
END

