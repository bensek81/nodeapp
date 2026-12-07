62

Tue Oct 12 2021 10:53:39 GMT+0100 (GMT+01:00)

 DB::table('users')->get();

$ users = DB:: table('users') - > get();
DB::
select
(
    'SELECT * FROM users WHERE name = ?',
    array(Input:: get('name'))
  );
$ product = DB:: table('product') - > get([ 'id', 'product_name' ]);
DB::
select
(
    'SELECT * FROM users WHERE name = "'.Input:: get('name').'"'
  );
DB:: table('users') - >
where
('name', Input:: get('name')) - > get();
DB::
select
('select * from users ');

