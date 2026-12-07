==============================
 react router catch all 404  
==============================
<Switch>    <Route path="/" exact component={Home}/>    <Route path="/about" component={About}/>    <Route component={Page404} /> </Switch>
<IfModule mod_rewrite.c>   RewriteEngine On   RewriteBase /   RewriteRule ^index\.html$ - [L]   RewriteCond %{REQUEST_FILENAME} !-f   RewriteCond %{REQUEST_FILENAME} !-d   RewriteCond %{REQUEST_FILENAME} !-l   RewriteRule . /index.html [L] </IfModule> 
  
==============================
4074 at  Tue Oct 12 2021 13:33:03 GMT+0100 (GMT+01:00)
==============================
