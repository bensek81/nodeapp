63

Tue Oct 12 2021 09:53:39 GMT+0000 (temps universel coordonné)

 DB::transaction

use Illuminate\ Support\ Facades\ DB;
DB::transaction(function() {
    DB::update('update users set votes = 1');
    DB::delete('delete from posts');
});
DB::beginTransaction();
try {
    DB::insert(...);
    DB::insert(...);
    DB::insert(...);
    DB::commit(); // all good } catch (\Exception $e) {     DB::rollback();     // something went wrong }

