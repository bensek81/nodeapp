53

Tue Oct 12 2021 09:53:38 GMT+0000 (temps universel coordonné)

 Concatenate columns in table

/*  Takes several columns to form a single name  */
select concat(prefix, ' ', first, ' ', last, ' ', suffix) as title from names

