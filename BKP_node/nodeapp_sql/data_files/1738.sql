1738

Tue Oct 12 2021 10:56:32 GMT+0100 (GMT+01:00)

 laravel tosql with bindings

$ query = DB:: table('table') - > whereIn('some_field', [ 1, 2, 30 ]);
$ sql = $ query - > toSql();
$ bindings = $ query - > getBindings();
User::
where
('id', ">", 10) - > toSql();

