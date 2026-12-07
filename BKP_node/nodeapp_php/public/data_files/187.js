187

Tue Oct 12 2021 10:12:20 GMT+0000 (temps universel coordonné)

 Laravel 8 query builder, Inner Join Clause

use Illuminate\ Support\ Facades\ DB;
$users = DB::table('users') - > join('contacts', 'users.id', '=', 'contacts.user_id') - > join('orders', 'users.id', '=', 'orders.user_id') - > select('users.*', 'contacts.phone', 'orders.price') - > get();
//Left join $users = DB::table('users')             ->leftJoin('posts', 'users.id', '=', 'posts.user_id')             ->get(); //Right join $users = DB::table('users')             ->rightJoin('posts', 'users.id', '=', 'posts.user_id')             ->get();

