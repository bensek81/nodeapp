<?php
ini_set('max_execution_time', '300000000'); 
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
ini_set('memory_limit', '2048M');

include_once('simplehtmldom_1_9_1/simple_html_dom.php');



// get DOM from URL or file
//$html = file_get_html('https://www.includehelp.com/android');
$html = file_get_html('https://adnan-tech.com/download/google-one-tap-sign-in-php-javascript/');

//$html = file_get_html($link);
        foreach($html->find('div.wpdm-button-area') as $e)
        {
            if(!empty($e->innertext))
            {

              echo "<br> voici l objet ou le array objet_array <br>";
              echo "<pre>";
              print_r($e->plaintext);
              echo "</pre>";


            
              // find all link
              foreach($e->find('a') as $e) 
              {
              $txt = $e->href;
              
              echo $txt . '<br>';
              }
              //$myfile = file_put_contents('cpp_q_r/'.$filename, $e->innertext.PHP_EOL , FILE_APPEND | LOCK_EX);
              //$response[] = $e->innertext ;

            }/*if*/
            
        }/*foreach*/

// find all link
foreach($html->find('a') as $e) 
{
    //echo $e->href . '<br>';

// LOCK_EX will prevent anyone else writing to the file at the same time
// PHP_EOL will add linebreak after each line
$txt = $e->href;
//$myfile = file_put_contents('android_links/android_1.txt', $txt.PHP_EOL , FILE_APPEND | LOCK_EX);
}
// find all image
//foreach($html->find('img') as $e)
//    echo $e->src . '<br>';

// find all image with full tag
//foreach($html->find('img') as $e)
//    echo $e->outertext . '<br>';

// find all div tags with id=gbar
//foreach($html->find('div#gbar') as $e)
//    echo $e->innertext . '<br>';

// find all span tags with class=gb1
//foreach($html->find('span.gb1') as $e)
//    echo $e->outertext . '<br>';

// find all td tags with attribite align=center
//foreach($html->find('td[align=center]') as $e)
//    echo $e->innertext . '<br>';
    
// extract text from table
//echo $html->find('td[align="center"]', 1)->plaintext.'<br><hr>';

// extract text from HTML
//echo $html->plaintext;
?>