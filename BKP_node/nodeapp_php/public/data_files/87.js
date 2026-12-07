87

Tue Oct 12 2021 10:12:10 GMT+0000 (temps universel coordonné)

 Command "make:controller" is not defined.

composer require flipbox / lumen - generator // Inside your bootstrap/app.php file, add:   $app->register(Flipbox\LumenGenerator\LumenGeneratorServiceProvider::class);

