1

Tue Oct 12 2021 09:53:31 GMT+0000 (temps universel coordonné)

 "i am a dummy flag" in MySQL

"i_am_a_dummy flag" in mysql engine refuses to execute any UPDATE or DELETE Statement,
if WHERE clause is not present in statement.Hence it will save user to DELETE or UPDATE table data without WHERE clause.We can achieve similar functionality with 'safe_updates'
option in MySQL.

