3345

Tue Oct 12 2021 10:59:16 GMT+0100 (GMT+01:00)

 print integer and string in SQL

declare @ x INT = 1
/* Declares an integer variable named "x" with the value of 1 */
PRINT 'There are ' + CAST(@ x AS VARCHAR) + ' alias combinations did not match a record'
/* Prints a string concatenated with x casted as a varchar */
print 'There are ' + cast(@ Number as varchar) + ' alias combinations did not match a record' print 'There are ' + convert(varchar, @ Number) + ' alias combinations did not match a record'

