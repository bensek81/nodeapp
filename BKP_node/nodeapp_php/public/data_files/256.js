256

Tue Oct 12 2021 10:12:27 GMT+0000 (temps universel coordonné)

 Pass all data to all pages laravel

use Illuminate\ Support\ Facades\ View;
class BaseController extends Controller {
    public
    function __construct() { //its just a dummy data object.     $user = User::all();      // Sharing is caring     View::share('user', $user);   } } 
        namespace App\ Providers;
        use Illuminate\ Support\ Facades\ View;
        use Illuminate\ Support\ ServiceProvider;
        use Illuminate\ Support\ Facades\ Schema;
        use Illuminate\ Support\ Facades\ Auth;
        use DB;
        class AppServiceProvider extends ServiceProvider {
            /**      * Bootstrap any application services.      *      * @return void      */
            public
            function boot() {
                View::share('key', 'value');
                Schema::defaultStringLength(191);
                $categories = DB::table('categories') - > get();
                View::share('categories', $categories);
            } /**      * Register any application services.      *      * @return void      */
            public
            function register() { //     } } 
                this work: ) use Illuminate\ Support\ Facades\ View;
            php artisan make: middleware SomeMiddleware
            # app / Providers / AppServiceProvider.php public
            function boot() { // add this     view()->share('someKey', 'This is shared data'); }
                {
                    {
                        Session::get('website_name', 'Value Goes Here')
                    }
                }

