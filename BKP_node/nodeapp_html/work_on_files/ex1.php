<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

function crawl_page($url, $depth = 5)
{
    static $seen = array();
    if (isset($seen[$url]) || $depth === 0) {
        return;
    }

    $seen[$url] = true;

    $dom = new DOMDocument('1.0');
    @$dom->loadHTMLFile($url);
    $anchors = $dom->getElementsByTagName('a');
    /*
     echo "<br> voici l objet ou le array anchors <br>";
    echo "<pre>";
    print_r($anchors);
    echo "</pre>";
    $i = 0;
    foreach ($anchors as $key => $element){
    	if($i++<100)
    	{
    		echo "<br> \$anchors[".$key."]= ";
    		echo "<br> voici l objet ou le array element <br>";
    		echo "<pre>";
    		print_r($element);
    		echo "</pre>";


    	}
    	else
    	{
    		return;
    		break;
    	}

    }

    die();
    */
    foreach ($anchors as $element) {
        $href = $element->getAttribute('href');
        if (0 !== strpos($href, 'http')) {
            $path = '/' . ltrim($href, '/');
            if (extension_loaded('http')) {
                $href = http_build_url($url, array('path' => $path));
            } else {
                $parts = parse_url($url);
                $href = $parts['scheme'] . '://';
                if (isset($parts['user']) && isset($parts['pass'])) {
                    $href .= $parts['user'] . ':' . $parts['pass'] . '@';
                }
                $href .= $parts['host'];
                if (isset($parts['port'])) {
                    $href .= ':' . $parts['port'];
                }
                $href .= dirname($parts['path'], 1).$path;
            }
        }
        crawl_page($href, $depth - 1);
    }
    echo "URL:",$url,PHP_EOL,"CONTENT:",PHP_EOL,$dom->saveHTML(),PHP_EOL,PHP_EOL;
}
crawl_page("https://www.codegrepper.com/code-examples/php/login+php", 2);
?>