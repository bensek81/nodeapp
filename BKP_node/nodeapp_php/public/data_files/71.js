71

Tue Oct 12 2021 10:12:09 GMT+0000 (temps universel coordonné)

 Call to undefined method Illuminate\Session\Store::set()

Replacing\ Session::set('u2f.registerData', $req);
WIth session(['u2f.registerData' => $req]);
Works

