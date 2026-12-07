138

Tue Oct 12 2021 10:53:46 GMT+0100 (GMT+01:00)

 Laravel query builder toSql

$ query = DB:: table('table') - > whereIn('some_field', [ 1, 2, 30 ]);
$ sql = $ query - > toSql();
$ bindings = $ query - > getBindings();
use Illuminate \ Database \ Eloquent \ Builder;
public function scopeFakePersons(Builder $ query): Builder { return $ query - >
where
('is_fake', 1);
}

