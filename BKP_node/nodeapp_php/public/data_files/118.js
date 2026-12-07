118

Tue Oct 12 2021 10:12:13 GMT+0000 (temps universel coordonné)

 ERROR 1071 (42000) at line 76: Specified key was too long; max key length is 767 bytes laravel

use Illuminate\ Support\ Facades\ Schema;
public
function boot() {
    Schema::defaultStringLength(191);
}
// Update your /app/Providers/AppServiceProvider.php to contain:  use Illuminate\Support\Facades\Schema;  public function boot() {     Schema::defaultStringLength(191); }  //ON this error  //   PDOException::("SQLSTATE[42S01]: Base table or view already exists: 1050 Table 'users' already exists") // After run ->  php artisan migrate:fresh  <- ! Note this will reset all tables in db
'charset' => 'utf8', 'collation' => 'utf8_unicode_ci',
'charset' => 'utf8mb4', 'collation' => 'utf8mb4_unicode_ci',

