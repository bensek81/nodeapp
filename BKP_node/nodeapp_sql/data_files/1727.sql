1727

Tue Oct 12 2021 10:56:31 GMT+0100 (GMT+01:00)

 laravel db facade

use Illuminate \ Support \ Facades \ DB;
DB:: transaction(
  function () { DB::
  update
('update users set votes = 1');
DB:: delete('delete from posts');
}
);
use Illuminate \ Support \ Facades \ DB;
$ users = DB::
select
('select * from users');
foreach ($ users as $ user) { echo $ user - > name;
} DB:: beginTransaction();
try { DB:: insert(...);
DB:: commit();
} catch (\ Throwable $ e) { DB:: rollback();
throw $ e;
} $ results = DB::
select
('select * from users where id = :id', [ 'id' = > 1 ]);
$ antiques = DB:: table('antiques') - >
join('images', 'images.antiques_id', '=', 'antiques.id') - > latest() - >
limit
(20) - > get([ 'antiques.*', 'images.path' ]);

