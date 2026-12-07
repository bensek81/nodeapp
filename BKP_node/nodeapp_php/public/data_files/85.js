85

Tue Oct 12 2021 10:12:10 GMT+0000 (temps universel coordonné)

 Column not found: 1054 Unknown column 'api token' in 'where clause

'guards' => ['web' => ['driver' => 'session', 'provider' => 'users', ], 'api' => ['driver' => 'passport', //instead of token          'provider' => 'users',         'hash' => false,     ], ], 
        1. So to answer this question, after racking my brain, I decided to clear the application, configuration, and route caches, that did the trick
        for me.php artisan cache: clear 2. You can run the above statement in your console when you wish to clear the application cache.What it does is that this statement clears all caches inside storage\ framework\ cache.php artisan route: cache 3. This clears your route cache.So
        if you have added a new route or have changed a route controller or action you can use this one to reload the same.php artisan config: cache

