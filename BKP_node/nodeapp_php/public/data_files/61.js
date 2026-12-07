61

Tue Oct 12 2021 10:12:07 GMT+0000 (temps universel coordonné)

 Auth log out laravel

Auth::logout();
public
function manualLogin() {
    $user = User::find(1);
    Auth::login($user);
    return redirect('/');
}
or Auth::logout();

