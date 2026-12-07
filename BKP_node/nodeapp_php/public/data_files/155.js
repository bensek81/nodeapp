155

Tue Oct 12 2021 10:12:17 GMT+0000 (temps universel coordonné)

 How to Log Query in Laravel

DB::enableQueryLog();
$arr_user = DB::table('users') - > select('name', 'email as user_email') - > get();
dd(DB::getQueryLog());
DB::enableQueryLog();
$user = DB::table('users') - > select('name', 'email as user_email') - > get();
dd(DB::getQueryLog());
html {
    height: 100 % ;
}
body {
    min - height: 100 % ;
    position: relative;
    padding - bottom: [footer - height]
}.footer {
    position: absolute;left: 0;right: 0;bottom: 0;height: [footer - height]
}

