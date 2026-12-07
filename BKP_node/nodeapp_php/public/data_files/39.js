39

Tue Oct 12 2021 10:12:04 GMT+0000 (temps universel coordonné)

 301 redirect

< ? php // Permanent 301 Redirect via PHP 	header("HTTP/1.1 301 Moved Permanently"); 	header("Location: http://domain.tld/new/location/"); 	exit(); ?>
301, "Moved Permanently" & mdash;
recommended
for SEO 302, "Found"
or "Moved Temporarily"
Meta Refresh
Redirect 301 / pagename.php http: //www.domain.com/pagename.html
    #For apache.htaccess RewriteEngine On RewriteCond % {
        HTTPS
    }
off RewriteRule(.*) https: //%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
    #In.htaccess Redirect 301 / old - page https: //www.example.com/new-page 
    #http to https and www to non - www RewriteEngine On RewriteCond % {
        HTTPS
    }
off[OR] RewriteCond % {
    HTTP_HOST
} ^ www\.[NC] RewriteCond % {
    HTTP_HOST
} ^ ( ? : www\.) ? (. + ) $[NC] RewriteRule ^ https : //%1%{REQUEST_URI} [L,NE,R=301]

