82

Tue Oct 12 2021 10:39:00 GMT+0000 (temps universel coordonné)

 HTML form, add the data into it and submit it to the database by connecting it to MySQL database using PHP.

< ? php // database connection code // $con = mysqli_connect('localhost', 'database_user', 'database_password','database');  $con = mysqli_connect('localhost', 'root', '','db_connect');  // get the post records $txtName = $_POST['txtName']; $txtEmail = $_POST['txtEmail']; $txtPhone = $_POST['txtPhone']; $txtMessage = $_POST['txtMessage'];  // database insert SQL code $sql = "INSERT INTO `tbl_contact` (`Id`, `fldName`, `fldEmail`, `fldPhone`, `fldMessage`) VALUES ('0', '$txtName', '$txtEmail', '$txtPhone', '$txtMessage')";  // insert in database  $rs = mysqli_query($con, $sql);  if($rs) { 	echo "Contact Records Inserted"; }  ?>
$con = mysqli_connect('localhost', 'root', '', & rsquo; db_connect & rsquo;);
The & ldquo;
db_connect & rdquo;
is our database name that we created before.After connection database you need to take post variable from the form.See the below code $txtName = $_POST['txtName'];
$txtEmail = $_POST['txtEmail'];
$txtPhone = $_POST['txtPhone'];
$txtMessage = $_POST['txtMessage']; <
!DOCTYPE html > < html xmlns = "http://www.w3.org/1999/xhtml" > < head > < meta http - equiv = "Content-Type"
content = "text/html; charset=utf-8" / > < title > Contact Form - PHP / MySQL Demo Code < /title> </head > < body > < fieldset > < legend > Contact Form < /legend> <form name="frmContact" method="post" action="contact.php"> <p> <label for="Name">Name </label > < input type = "text"
name = "txtName"
id = "txtName" > < /p> <p> <label for="email">Email</label > < input type = "text"
name = "txtEmail"
id = "txtEmail" > < /p> <p> <label for="phone">Phone</label > < input type = "text"
name = "txtPhone"
id = "txtPhone" > < /p> <p> <label for="message">Message</label > < textarea name = "txtMessage"
id = "txtMessage" > < /textarea> </p > < p > < /p> <p> <input type="submit" name="Submit" id="Submit" value="Submit"> </p > < /form> </fieldset > < /body> </html >
    <
    ? php //Step1  $db = mysqli_connect('localhost','username','password','database_name')  or die('Error connecting to MySQL server.'); ?>  <html>  <head>  </head>  <body>  <h1>PHP connect to MySQL</h1> </body> </html>

