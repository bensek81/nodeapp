==============================
 angular prod apache config for route  
==============================
Option 2: .htaccess  <IfModule mod_rewrite.c>     RewriteEngine on      # Don't rewrite files or directories     RewriteCond %{REQUEST_FILENAME} -f [OR]     RewriteCond %{REQUEST_FILENAME} -d     RewriteRule ^ - [L]      # Rewrite everything else to index.html     # to allow html5 state links     RewriteRule ^ index.html [L] </IfModule>
Option 1: Virtual Host  <VirtualHost *:80>     ServerName my-app      DocumentRoot /path/to/app      <Directory /path/to/app>         RewriteEngine on          # Don't rewrite files or directories         RewriteCond %{REQUEST_FILENAME} -f [OR]         RewriteCond %{REQUEST_FILENAME} -d         RewriteRule ^ - [L]          # Rewrite everything else to index.html         # to allow html5 state links         RewriteRule ^ index.html [L]     </Directory> </VirtualHost>
  
==============================
471 at  Tue Oct 12 2021 13:26:49 GMT+0100 (GMT+01:00)
==============================
