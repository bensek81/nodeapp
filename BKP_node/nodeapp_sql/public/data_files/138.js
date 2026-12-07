138

Tue Oct 12 2021 09:53:46 GMT+0000 (temps universel coordonné)

 Laravel query builder toSql

$query = DB::table('table') - > whereIn('some_field', [1, 2, 30]);
$sql = $query - > toSql();
$bindings = $query - > getBindings();
use Illuminate\ Database\ Eloquent\ Builder;
public
function scopeFakePersons(Builder $query): Builder {
    return $query - > where('is_fake', 1);
}

