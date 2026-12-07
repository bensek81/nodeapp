<?php
ini_set('max_execution_time', '300000000'); 
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
//Unlimited momory limit
ini_set('memory_limit', '2048M');
error_reporting(E_ALL);

include_once('simplehtmldom_1_9_1/simple_html_dom.php');

$file = file('javascript_links/php_1.txt'); # read file into array


          $link = "https://www.codegrepper.com/code-examples/php/show+selected+value+in+dropdown+laravel";

        $html = file_get_html($link);
        echo "<br> voici l objet ou le array objet_array <br>";
        echo "<pre>";
        //print_r($html->find('div#answer_box1_holder'));
        echo "</pre>";


      if(!empty($html->find('div#answer_box1_holder')))
      {
            foreach($html->find('div#answer_box1_holder') as $e)
          {
              echo $e->innertext . '<br>';
             
          }
        }
     die();


$file = array_unique($file);
$tmp_array = array();
$arrResp = array();

foreach ($file as $key => $value) 
{

 $value = trim($value) ;

 if(!is_null($value) && !empty($value) && $value !== '') 
 {
    $tmp_array[] = $value;
    $link = 'https://www.codegrepper.com'.$value;
    echo "<br> line ".$key." : : ";
    echo "  ".$link."<br>";
    $response = array();

    $take_out = '/';
    $put_in = '__';
    $new_value = str_replace( $take_out, $put_in, $value);
    $new_value = str_replace( '+', '_', $new_value);

    //echo "<br> new_value <br>";
    //echo $new_value;
    
     $txt = $new_value.'__?'; 
     $dir = 'php_q_r/';
     $filename = $new_value.'.txt';

     if (file_exists($dir.$filename)) 
     {
     	echo "The file $filename exists";
	 } 
	 else 
	 {

          $link = "https://www.codegrepper.com/code-examples/php/show+selected+value+in+dropdown+laravel";

        $html = file_get_html($link);
      if(!empty($html->find('div.TaysCodeMirror-lines')))
      {
            foreach($html->find('div.TaysCodeMirror-lines') as $e)
          {
              echo $e->innertext . '<br>';
             
          }
            die();

	         echo "The file $filename does not exist";
		    
	 	       $arrResp["question"] = $txt;

	 	       $myfile = file_put_contents('php_q_r/'.$filename, $txt.PHP_EOL , FILE_APPEND | LOCK_EX);
     
    
      
      	 	foreach($html->find('div.TaysCodeMirror-lines') as $e)
      	 	{
      	     	echo $e->innertext . '<br>';
      	     	$myfile = file_put_contents('php_q_r/'.$filename, $e->innertext.PHP_EOL , FILE_APPEND | LOCK_EX);
      	     	$response[] = $e->innertext ;
      	 	}

      	 	$arrResp["response"] = $response;
      }
  	} 	
 }
 else
 {
  echo "<br> empty value <br>";
  echo $value;

 }

// echo "<br> voici l objet ou le array arrResp <br>";
// echo "<pre>";
// print_r($arrResp);
// echo "</pre>";


}
die();
$file = array();
$file = $tmp_array;
$count = count($file);

$french_query ="";

if($count > 0) # file is not empty
{
    $french_query = "INSERT into french_keywords (keyword) values";
    $i = 0;
    $value = "";
    foreach($file as $row)
    {
        $french_query .= "('".$row."')";
        $i++;
        $french_query .= $i < $count ? ',':'';
    }

try{

    $conn->exec($french_query);

    $keyword_id = $conn->lastInsertId();
   
    echo "<br> New record created successfully";
    echo ' number ' . $keyword_id . ' was inserted <br>';

    } 
    catch(PDOException $e) 
    {
        echo $french_query . "<br><br><br>" . $e->getMessage();
    }
    //echo "<br> english_query <br>";
    //echo $english_query;
}





die();
// get DOM from URL or file
$html = file_get_html('https://www.codegrepper.com/code-examples/html/how+to+send+html+file+by+express+get+request');

foreach($html->find('textarea.code_mirror_code') as $e)
    echo $e->innertext . '<br>';


?>