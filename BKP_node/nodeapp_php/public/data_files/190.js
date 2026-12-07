190

Tue Oct 12 2021 10:12:20 GMT+0000 (temps universel coordonné)

 Laravel Eloquent, group by month/year

$model - > select(DB::raw('count(id) as `data`'), DB::raw("DATE_FORMAT(created_at, '%m-%Y') new_date"), DB::raw('YEAR(created_at) year, MONTH(created_at) month')) - > groupby('year', 'month') - > get();

