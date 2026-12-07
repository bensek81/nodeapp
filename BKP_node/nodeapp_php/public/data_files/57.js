57

Tue Oct 12 2021 10:12:07 GMT+0000 (temps universel coordonné)

 Array to String Conversion in PHP

Using implode()
function in Php-- -- -- -- -- -- -- -- -- -- -- - Syntax implode(separator, array);
Example < ? php //assigning value to the array   $dummyArr = array("Hello","Greppers,","Ankur","here !");      echo implode(" ",$dummyArr);// Use of implode function   ?>      Output: Hello Greppers, Ankur here !
$gadget = array('computer', 'mobile', 'tablet');
echo implode($arr);
phpCopy < ? php $array = ["Lili", "Rose", "Jasmine", "Daisy"];
$JsonObject = serialize($array);
echo "The array is converted to the Json string.";
echo "\n";
echo "The Json string is $JsonObject"; ? >
$person = ['name' => 'Jon', 'age' => 26, 'status' => null, 'friends' => ['Matt', 'Kaci', 'Jess']];
echo json_encode($person); // {"name":"Jon","age":26,"status":null,"friends":["Matt","Kaci","Jess"]} 
// Use json_encode to collapse the array to json string: $stuff = array(1,2,3); print json_encode($stuff);   //Prints [1,2,3]
function subArraysToString($ar, $sep = ', ') {
    $str = '';
    foreach($ar as $val) {
            $str. = implode($sep, $val);
            $str. = $sep; // add separator between sub-arrays     }     $str = rtrim($str, $sep); // remove last separator     return $str; }  // $food array from example above echo subArraysToString($food); // apple, raspberry, pear, banana, peas, carrots, cabbage, wheat, rice, oats

