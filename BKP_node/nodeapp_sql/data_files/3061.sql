3061

Tue Oct 12 2021 10:58:46 GMT+0100 (GMT+01:00)

 output data in sql

< ? php
/* Connect to your database */
$ con = mysqli_query("hostname", "username", "pwd", "database");
/* Select Columns from table*/
$ sql = "SELECT * FROM `TABLE`";
/* Query your SQL code to SQLDatabase */
$ result = mysqli_query($ con, $ sql);
/* Find rows in table*/
$ check = mysqli_num_rows($ result);
if($ check > 0) { while($ data = mysqli_fetch_assoc($ result)) {
/* Print all of your data*/
echo $ data [ "ColName" ];
} } ? >

