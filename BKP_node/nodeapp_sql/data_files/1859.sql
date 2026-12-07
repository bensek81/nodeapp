1859

Tue Oct 12 2021 10:56:44 GMT+0100 (GMT+01:00)

 ms sql print more than 1 variable

declare @ first INT = 1,
@ second int = 2 PRINT '1st var ' + CAST(@ first AS VARCHAR) + ' 2nd var ' + CAST(@ second AS VARCHAR)

