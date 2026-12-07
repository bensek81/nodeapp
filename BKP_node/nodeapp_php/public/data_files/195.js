195

Tue Oct 12 2021 10:12:21 GMT+0000 (temps universel coordonné)

 Laravel Password Validation

'password' => 'required|confirmed', reference: https: //laravel.com/docs/4.2/validation#rule-confirmed  The field under validation must have a matching field of foo_confirmation.  For example, if the field under validation is password, a matching password_confirmation field must be present in the input.
    'password' => 'required|                min:6|                regex:/^.*(?=.{3,})(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[\d\x])(?=.*[!$#%]).*$/|                confirmed',
    $this - > validate($request, ['name' => 'required|min:3|max:50', 'email' => 'email', 'vat_number' => 'max:13', 'password' => 'required|confirmed|min:6', ]);
$request - > validate(['email' => 'required|exists:users', 'password' => 'required|password']);

