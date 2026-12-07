138

Tue Oct 12 2021 10:12:15 GMT+0000 (temps universel coordonné)

 General error: 1215 Cannot add foreign key constraint laravel

Laravel 5.8 Added bigIncrements As Defaults So there is mismatch in foreign key field types.You see bigIncrements(id) in User table and unsigned Integer(user_id) in questions table.How to fix: 1. Either change original migration from bigIncrements() to just increments() 2. Or in your foreign key column do unsignedBigInteger() instead of unsignedInteger().

