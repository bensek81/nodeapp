127

Tue Oct 12 2021 09:53:45 GMT+0000 (temps universel coordonné)

 Illuminate\Database\QueryException: SQLSTATE[42S22]: Column not found: 1054 Unknown column 'updated at' in 'field list'

class ABC extends Model { //to turn of just one field const UPDATED_AT = null; //to turn off timestamp completely public $timestamps = false;

