98

Tue Oct 12 2021 12:26:10 GMT+0000 (temps universel coordonné)

 FailedToParse: Password must be URL Encoded for mongodb:

If the username or password in your db connection string includes signs like @, colon: , slash / , or the percent sign % character, use percent encoding i.e.replace @ with @,: with: , / with /, % with % in your connection string

