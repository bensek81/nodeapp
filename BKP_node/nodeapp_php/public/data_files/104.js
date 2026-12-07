104

Tue Oct 12 2021 10:12:12 GMT+0000 (temps universel coordonné)

 Date time format for laravel validation

$request - > validate(['start_date' => 'date_format:d/m/Y', 'end_date' => 'date_format:d/m/Y']);
'dob' => 'required|date_format:Y-m-d|after_or_equal:1920-01-01'

