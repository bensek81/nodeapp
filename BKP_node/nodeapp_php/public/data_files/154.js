154

Tue Oct 12 2021 10:12:17 GMT+0000 (temps universel coordonné)

 How do I make a redirect in PHP?

//PHP redirect  header("Location: https://www.codegrepper.com/my-redirect-page.php");  die();  
header("Location: http://example.com/redirect_page.php");
die(); //Force the script to quit, or you would raise an error...
header("location: THE LOCATION"); //"THE LOCATION", put in a URL or directory to redirect to. For example, header("location: https://google.com/"); or header("location: ../../images/dog/");

