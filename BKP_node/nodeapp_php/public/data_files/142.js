142

Tue Oct 12 2021 10:12:16 GMT+0000 (temps universel coordonné)

 Get last id in laravel

// how to get last inserted id in laravel  //METHOD-1 $data->save(); $lastId = $data->id;  //METHOD-2 $data = Booking::latest('id')->first(); $id = data->id;
$last3 = DB::table('items') - > latest('id') - > first();
DB::getPdo() - > lastInsertId();
$id = DB::table('users') - > insertGetId(['name' => 'Akash Savani', 'email' => 'akash@gmail.com']);
$last2 = DB::table('items') - > orderBy('id', 'DESC') - > first();
$last = DB::table('items') - > latest() - > first();

