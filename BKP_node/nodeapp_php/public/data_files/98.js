98

Tue Oct 12 2021 10:12:11 GMT+0000 (temps universel coordonné)

 Creating a Basic Route in Laravel 8

use App\ Http\ Controllers\ PagesController; // Create route for About Page Route::get('about-us', [PagesController::class, 'aboutPage'])->name('pages.about');
Route::get('/user/profile', [UserProfileController::class, 'show']) - > name('profile');
Route::match(['get', 'post'], '/', function() { // });

