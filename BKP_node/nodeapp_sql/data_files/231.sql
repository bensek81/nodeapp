231

Tue Oct 12 2021 10:53:56 GMT+0100 (GMT+01:00)

 SQL print multiple variable

declare @ x INT = 1 PRINT 'There are ' + CAST(@ x AS VARCHAR) + ' alias combinations did not match a record' declare @ first INT = 1,
@ second int = 2 PRINT '1st var ' + CAST(@ first AS VARCHAR) + ' 2nd var ' + CAST(@ second AS VARCHAR)

