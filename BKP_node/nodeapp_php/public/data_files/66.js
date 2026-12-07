66

Tue Oct 12 2021 10:12:08 GMT+0000 (temps universel coordonné)

 CURL PHP POST

$post = ['teste' => $_POST['teste']];
httpPost('url.com', $post); // function function httpPost($url, $data) {    	$curl = curl_init($url);     curl_setopt($curl, CURLOPT_POST, true);     curl_setopt($curl, CURLOPT_POSTFIELDS, $data);     curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);     $response = curl_exec($curl);     curl_close($curl);     return $response; }
// set post fields $post = [     'username' => 'user1',     'password' => 'passuser1',     'gender'   => 1, ];  $ch = curl_init('http://www.example.com'); curl_setopt($ch, CURLOPT_RETURNTRANSFER, true); curl_setopt($ch, CURLOPT_POSTFIELDS, $post);  // execute! $response = curl_exec($ch);  // close the connection, release resources used curl_close($ch);  // do anything you want with your response var_dump($response);
<
? php $post = ['username' => 'user1', 'password' => 'passuser1', 'gender' => 1, ];
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'http://www.domain.com');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($post));
$response = curl_exec($ch);
var_export($response);
PHP cURL GET Request A GET request retrieves data from a server.This can be a website & rsquo;
s HTML, an API response or other resources. < ? php $cURLConnection = curl_init();
curl_setopt($cURLConnection, CURLOPT_URL, 'https://hostname.tld/phone-list');
curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
$phoneList = curl_exec($cURLConnection);
curl_close($cURLConnection);
$jsonArrayResponse - json_decode($phoneList);

function getUrl($url) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, TRUE);
    $response = curl_exec($ch);
    curl_close($ch);
    return $response;
}
// Get cURL resource $curl = curl_init(); // Set some options - we are passing in a useragent too here curl_setopt_array($curl, [     CURLOPT_RETURNTRANSFER => 1,     CURLOPT_URL => 'http://testcURL.com',     CURLOPT_USERAGENT => 'Codular Sample cURL Request',     CURLOPT_POST => 1,     CURLOPT_POSTFIELDS => [         item1 => 'value',         item2 => 'value2'     ] ]); // Send the request & save response to $resp $resp = curl_exec($curl); // Close request to clear up some resources curl_close($curl);

