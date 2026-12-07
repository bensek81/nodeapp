139

Tue Oct 12 2021 10:12:15 GMT+0000 (temps universel coordonné)

 Get Current Page URL in PHP

< ? php $uri = $_SERVER['REQUEST_URI'];
echo $uri; // Outputs: URI   $protocol = ((!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] != 'off') || $_SERVER['SERVER_PORT'] == 443) ? "https://" : "http://";  $url = $protocol . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI']; echo $url; // Outputs: Full URL   $query = $_SERVER['QUERY_STRING']; echo $query; // Outputs: Query String ?>
<
? php
if (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') $url = "https://";
else $url = "http://"; // Append the host(domain name, ip) to the URL.        $url.= $_SERVER['HTTP_HOST'];             // Append the requested resource location to the URL        $url.= $_SERVER['REQUEST_URI'];                echo $url;     ?> 
<
? php
if (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') $url = "https://";
else $url = "http://"; // Append the host(domain name, ip) to the URL.        $url.= $_SERVER['HTTP_HOST'];             // Append the requested resource location to the URL        $url.= $_SERVER['REQUEST_URI'];                echo $url;     ?>   
$protocol = strpos(strtolower($_SERVER['SERVER_PROTOCOL']), 'https') === FALSE ? 'http' : 'https';
$host = $_SERVER['HTTP_HOST'];
$script = $_SERVER['SCRIPT_NAME'];
$params = $_SERVER['QUERY_STRING'];
$currentUrl = $protocol.
'://'.$host.$script.
'?'.$params;
echo $currentUrl;

