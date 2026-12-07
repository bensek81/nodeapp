153

Tue Oct 12 2021 10:12:17 GMT+0000 (temps universel coordonné)

 How do I get PHP errors to display

// Add these lines somewhere on top of your PHP file: ini_set('display_errors', 1); ini_set('display_startup_errors', 1); error_reporting(E_ALL);
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
// Report all PHP errors error_reporting(E_ALL); //or error_reporting(-1); //or error_reporting(0);
//PHP functions ini_set('display_errors', 1); ini_set('display_startup_errors', 1); error_reporting(E_ALL);  //.htaccess php_flag display_startup_errors on php_flag display_errors on php_flag html_errors on php_flag log_errors on php_value error_log  /home/path/public_html/domain/PHP_errors.log
error_reporting(E_ALL);
ini_set('display_errors', 1);

