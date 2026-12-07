193

Tue Oct 12 2021 10:12:20 GMT+0000 (temps universel coordonné)

 Laravel Middleware route group

Route::middleware(['first', 'second']) - > group(function() {
            Route::get('/', function() { // Uses first & second middleware...     });      Route::get('/user/profile', function () {         // Uses first & second middleware...     }); });

