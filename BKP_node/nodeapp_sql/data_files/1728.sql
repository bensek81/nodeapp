1728

Tue Oct 12 2021 10:56:31 GMT+0100 (GMT+01:00)

 laravel db transaction

DB::beginTransaction();  try {     DB::insert(...);     DB::insert(...);     DB::insert(...);      DB::commit();     // all good } catch (\Exception $e) {     DB::rollback();     // something went wrong }
use Illuminate\Support\Facades\DB;  DB::transaction(function () {     DB::update('update users set votes = 1');      DB::delete('delete from posts'); });
// try...catch try {     // Transaction     $exception = DB::transaction(function() {          // Do your SQL here      });      if(is_null($exception)) {         return true;     } else {         throw new Exception;     }  } catch(Exception $e) {     return false; } 
DB::beginTransaction();  try {     DB::insert(...);         DB::commit(); } catch (\Throwable $e) {     DB::rollback();     throw $e; }
DB::beginTransaction(); try { /** Statement */   DB::commit(); }  catch (\Exception $e) { /** Statement if failed */ DB::rollback(); }
DB::beginTransaction();  try {     DB::insert(...);         DB::commit(); } catch (\Exception $e) {     DB::rollback();     throw $e; } catch (\Throwable $e) {     DB::rollback();     throw $e; }

