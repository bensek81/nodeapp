787

Tue Oct 12 2021 10:54:54 GMT+0100 (GMT+01:00)

 db begintransaction laravel

// try...catch try {     // Transaction     $exception = DB::transaction(function() {          // Do your SQL here      });      if(is_null($exception)) {         return true;     } else {         throw new Exception;     }  } catch(Exception $e) {     return false; } 
DB::beginTransaction();  try {     DB::insert(...);     DB::insert(...);     DB::insert(...);      DB::commit();     // all good } catch (\Exception $e) {     DB::rollback();     // something went wrong } 
DB::beginTransaction();  try {     DB::insert(...);         DB::commit(); } catch (\Throwable $e) {     DB::rollback();     throw $e; }

