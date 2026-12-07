1187

Tue Oct 12 2021 10:55:35 GMT+0100 (GMT+01:00)

 how do you connect the database

I USE JDCB I use CONNECTION database to make connection I create STATEMENT than I use statement to create query
And run the query
and get the RESULT
SET
  Connection = import java.sql.Connection;
Driver manager = import java.sql.DriverManager;
Connection connection = DriverManager.getConnection(url, userName, passWord);
Connection String Syntax: jdbc: DataBaseType "subprotocal:Host:port:SID  After succesfully created the connect next step is STATEMENT  import java.sql.Statement; Statement statement = connection.createStatement();  -We use createStatement() method to create the statement from our connection. -The result we get from this type of statement can only move from top to bottom, not other way around  Once we have statement we can run the query and get the result to ResultSet format  		import java.sql.ResultSet;          We use the method executeQuery() to execute our queries  ResultSet result = statement.executeQuery("
Select
  *
from
  employees ");
<?php $servername = " localhost "; $username = " yourusername "; // For MYSQL the predifined username is root $password = " yourpassword "; // For MYSQL the predifined password is " "(blank)  // Create connection $conn = new mysqli($servername, $username, $password);    // Check connection   if ($conn->connect_error) {      die(" Connection failed: " . $conn->connect_error); }  echo " Connected successfully ";  ?>

