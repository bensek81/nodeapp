127

Tue Oct 12 2021 10:53:45 GMT+0100 (GMT+01:00)

 Illuminate\Database\QueryException: SQLSTATE[42S22]: Column not found: 1054 Unknown column 'updated at' in 'field list'

class ABC extends Model { //to turn of just one field const UPDATED_AT = null; //to turn off timestamp completely public $timestamps = false;

