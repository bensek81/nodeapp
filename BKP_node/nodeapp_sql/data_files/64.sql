64

Tue Oct 12 2021 10:53:39 GMT+0100 (GMT+01:00)

 DB: in eloquent using sql

$ results = DB::
select
('select * from users where id = :id', [ 'id' = > 1 ]);

