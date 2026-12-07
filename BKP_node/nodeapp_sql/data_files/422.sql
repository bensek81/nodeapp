422

Tue Oct 12 2021 10:54:17 GMT+0100 (GMT+01:00)

 bigrock database connection string

< ! --? 	$connect=mysql_connect("dbserver","dbuser","dbpassword") or die("Unable to Connect"); 	mysql_select_db("dbname") or die("Could not open the db"); 	$showtablequery="SHOW TABLES FROM dbname"; 	$query_result=mysql_query($showtablequery); 	while($showtablerow = mysql_fetch_array($query_result)) 	{ 	echo $showtablerow[0]." "; 	}  	?-->

