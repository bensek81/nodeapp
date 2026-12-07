35

Mon Oct 04 2021 19:23:59 GMT+0100 (GMT+01:00)

  code-examples  javascript  FailedToParse: Password must be URL Encoded for mongodb:  ?

If the username or password in your db connection string includes signs like @, colon: , slash / , or the percent sign % character, use percent encoding i.e.replace @ with @,: with: , / with /, % with % in your connection string

