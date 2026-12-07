4054

Tue Oct 12 2021 11:00:28 GMT+0100 (GMT+01:00)

 sql print concatenate

declare @ x INT = 1
/* Declares an integer variable named "x" with the value of 1 */
PRINT 'There are ' + CAST(@ x AS VARCHAR) + ' alias combinations did not match a record'
/* Prints a string concatenated with x casted as a varchar */

