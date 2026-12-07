==============================
 apache angular routing  
==============================
RewriteEngine On   # If an existing asset or directory is requested go to it as it is RewriteCond %{DOCUMENT_ROOT}%{REQUEST_URI} -f [OR] RewriteCond %{DOCUMENT_ROOT}%{REQUEST_URI} -d RewriteRule ^ - [L]  # If the requested resource doesn't exist, use index.html RewriteRule ^ /index.html
  
==============================
489 at  Tue Oct 12 2021 13:26:51 GMT+0100 (GMT+01:00)
==============================
