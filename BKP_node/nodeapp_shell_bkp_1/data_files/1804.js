1804

Mon Oct 04 2021 19:27:55 GMT+0100 (GMT+01:00)

  code-examples  javascript  reactjs .htaccess  ?

< IfModule mod_rewrite.c > RewriteEngine On RewriteBase / subdirectory RewriteRule ^ index.html$ - [L] RewriteCond % {
    REQUEST_FILENAME
}!-f RewriteCond % {
    REQUEST_FILENAME
}!-d RewriteCond % {
    REQUEST_FILENAME
}!-l RewriteRule. / index.html[L] < /IfModule>
Nginx: location / {
    try_files $uri / index.html;
}
Apache < IfModule mod_rewrite.c > RewriteEngine On RewriteBase / RewriteRule ^ index.html$ - [L] RewriteCond % {
    REQUEST_FILENAME
}!-f RewriteCond % {
    REQUEST_FILENAME
}!-d RewriteCond % {
    REQUEST_FILENAME
}!-l RewriteRule. / index.html[L] < /IfModule>

