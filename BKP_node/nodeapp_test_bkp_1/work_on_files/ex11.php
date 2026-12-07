<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

include_once('simplehtmldom_1_9_1/simple_html_dom.php');



// get DOM from URL or file
$html = file_get_html('https://www.codegrepper.com/code-examples/html/how+to+send+html+file+by+express+get+request');

foreach($html->find('textarea.code_mirror_code') as $e)
    echo $e->innertext . '<br>';


?>