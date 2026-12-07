106

Tue Oct 12 2021 10:12:12 GMT+0000 (temps universel coordonné)

 Definir una constante para llamar archivos en puglins de WordPress

define('MY_PLUGIN_PATH', plugin_dir_path(__FILE__));
include(MY_PLUGIN_PATH.
    'includes/admin-page.php');
include(MY_PLUGIN_PATH.
    'includes/classes.php'); // etc.

